module.exports = ({config}) => process.env.ALDER_WEB_BASE ? {...config, experiments: {...config.experiments, baseUrl: process.env.ALDER_WEB_BASE}} : config;
