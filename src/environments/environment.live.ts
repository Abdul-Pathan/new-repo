/** Production environment file */
export const environment = {
  production: true,
  backend: '/lms/api/',
  batchId: 3001,
  batchName: 'Agilent batch',
  // CAPTCH_SECREAT_KEY: '6LdjHGEfAAAAADzFifBd4sUlEthTg2GfWc4-zdmK' /*production captcha key */,
  // CAPTCH_SITE_KEY:'6LdjHGEfAAAAADLHpLsppEVS1cnnoGNqI2fQFNad' /*production captcha key */,
  CAPTCH_SECREAT_KEY: '6Lcjpr8qAAAAAHHqvpHPhTkPwk6nQXjyD6PNzWyz' /* new production captcha key */,
  CAPTCH_SITE_KEY:'6Lcjpr8qAAAAAALj6j3GBFh46Id4nJdF2mmjQ2Z0' /*new production captcha key */,
  DAKONET_SPAIN_EMAIL:'dakonet.spain@agilent.com',
  POLICY_LINK:"https://www.agilent.com/home/privacy-policy"
};

//BUILD COMMAND : ng build --configuration=live  --base-href=/uat/user