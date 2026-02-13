
export const environment = {
    production: true,
    //backend: 'https://dakonet.ethosh.net/lms/api/',
    // backend: 'https://dakonet.ethosh.net/lmsqa/api/',
    // backend:'https://www.stgdakonet.agilent.com/api/lms/',
    //backend: 'https://dakonet.ethosh.net/lmsuat/api/',
    backend: 'https://www.dakonet.agilent.com/lms/api/',
    batchId: 3001,
    batchName: 'Agilent batch',    
    // CAPTCH_SECREAT_KEY: '6Ldh4bIaAAAAAOoy_mz-MXLb1EGjYzHF2Hi06Txv', /** development server https://dakonet.ethosh.net captch key  */
    // CAPTCH_SITE_KEY:'6Ldh4bIaAAAAAMkYhhZzLCu4gN9wuHP3ruVyMjNb', /** development server https://dakonet.ethosh.net captch key  */
    DAKONET_SPAIN_EMAIL:'dakonet.spain@agilent.com',
    POLICY_LINK:"https://www.agilent.com/home/privacy-policy",
    // CAPTCH_SECREAT_KEY: '6LcL_ZMqAAAAAJb3c8Nq8uZe0QiQ_lK4vsDV8O9Q', /** staging server https://www.stgdakonet.agilent.com/ captch key  */
    // CAPTCH_SITE_KEY:'6LcL_ZMqAAAAAPb_geKGxrFqXfPfJK055uR8r-Xi', /** staging server https://www.stgdakonet.agilent.com/ captch key  */
    // CAPTCH_SECREAT_KEY: '6LdjHGEfAAAAADzFifBd4sUlEthTg2GfWc4-zdmK' /*production captcha key */,
    // CAPTCH_SITE_KEY:'6LdjHGEfAAAAADLHpLsppEVS1cnnoGNqI2fQFNad', /*production captcha key */
    CAPTCH_SECREAT_KEY: '6Lcjpr8qAAAAAALj6j3GBFh46Id4nJdF2mmjQ2Z0' /* new production captcha key */,
    CAPTCH_SITE_KEY:'6Lcjpr8qAAAAAHHqvpHPhTkPwk6nQXjyD6PNzWyz' /*new production captcha key */,
};
// ng build --prod --base-href /uat/user/ --deploy-url /uat/user/