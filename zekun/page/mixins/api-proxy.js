/**
 * 监听api的执行结果,存储至data中的约定字段
 */

const { proxyMaApi, API_STATUS } = require('../util/api');

const apiProxyMixin = {
  data: {
    apiProxyConfig: {
      logParams: true // 执行api时，打印入参
    },
    apiProxyRevoker: null, // 代理撤销器
    apiResult: {}, // api执行结果
    targetApiNames: [] // 需要代理的目标api名称列表
  },
  onLoad() {
    this.proxyZekunApi();
  },
  onUnload() {
    this.unproxyZekunApi();
  },
  proxyZekunApi() {
    // 监听api的回调，将回调结果回显至页面
    const apiList = this.data.targetApiNames;
    if (!apiList.length) {
      return;
    }
    const self = this;
    const apiProxyRevoker = proxyMaApi({
      self,
      apiList,
      before: ({ apiName, params: originParms }) => {
        const params = { ...(originParms[0] ?? {}) };
        delete params.success;
        delete params.fail;
        delete params.pagePath;
        this.updateApiResult({
          apiName,
          status: API_STATUS.EXECUTING
        });
        if (this.data.apiProxyConfig.logParams) {
          console.log(`${apiName} 调用入参： `, params);
        }
      },
      success: (apiName, result) => {
        this.updateApiResult({
          apiName,
          status: API_STATUS.SUCCESS,
          result
        });
        console.log(`${apiName} 调用成功： `, result);
      },
      fail: (apiName, result) => {
        this.updateApiResult({
          apiName,
          status: API_STATUS.FAIL,
          result
        });
        console.log(`${apiName} 调用失败： `, result);
      }
    });
    this.setData({ apiProxyRevoker });
  },
  // 清除代理
  unproxyZekunApi() {
    this.data.apiProxyRevoker && this.data.apiProxyRevoker();
  },
  // 更新执行结果
  updateApiResult({ apiName, status, result }) {
    this.setData({
      apiResult: {
        apiName,
        status,
        result
      }
    });
  }
};

module.exports = apiProxyMixin;
