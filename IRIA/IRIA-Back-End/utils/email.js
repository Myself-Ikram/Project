const dotenv = require("dotenv");
dotenv.config({ path: "../config.env" });
const SibApiV3Sdk = require("sib-api-v3-sdk");

const apiKey = process.env.API_KEY_EMAIL;
SibApiV3Sdk.ApiClient.instance.authentications["api-key"].apiKey = apiKey;
const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();

module.exports = apiInstance;
