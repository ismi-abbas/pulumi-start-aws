import * as pulumi from "@pulumi/pulumi";
import * as aws from "@pulumi/aws";
import * as awsx from "@pulumi/awsx";

// Create an AWS resource (S3 Bucket)
const bucket = new aws.s3.Bucket("my-bucket-abbas-test-pululu");

const website = new aws.s3.BucketWebsiteConfiguration("pulumi-website", {
  bucket: bucket.id,
  indexDocument: {
    suffix: "index.html",
  },
});

const ownershipControls = new aws.s3.BucketOwnershipControls(
  "ownership-controls",
  {
    bucket: bucket.id,
    rule: {
      objectOwnership: "ObjectWriter",
    },
  }
);

// Enable public access to the website:
const publicAccessBlock = new aws.s3.BucketPublicAccessBlock(
  "public-access-block",
  {
    bucket: bucket.id,
    blockPublicAcls: false,
  }
);

const bucketObject = new aws.s3.BucketObject(
  "index.html",
  {
    bucket: bucket.id,
    source: new pulumi.asset.FileAsset("index.html"),
    contentType: "text/html",
    acl: "public-read",
  },
  { dependsOn: [ownershipControls, publicAccessBlock] }
);

const css = new aws.s3.BucketObject(
  "styles.css",
  {
    bucket: bucket.id,
    source: new pulumi.asset.FileAsset("styles.css"),
    contentType: "text/css",
    acl: "public-read",
  },
  { dependsOn: [ownershipControls, publicAccessBlock] }
);

const script = new aws.s3.BucketObject(
  "script.js",
  {
    bucket: bucket.id,
    source: new pulumi.asset.FileAsset("script.js"),
    contentType: "application/javascript",
    acl: "public-read",
  },
  { dependsOn: [ownershipControls, publicAccessBlock] }
);


export const url = pulumi.interpolate`http://${website.websiteEndpoint}`;

export const bucketName = bucket.id;
