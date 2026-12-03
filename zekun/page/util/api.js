/**
 * 代理 zekun 的 api，在回调前进行特定的处理
 */
function proxyMaApi({ self, apiList, before: beforeHook, success: successHook, fail: failHook }) {
  const apiNames = apiList instanceof Array ? apiList : [apiList];
  const handler = {
    get(obj, prop) {
      if (!apiNames.includes(prop) || !obj[prop] instanceof Function) {
        return obj[prop];
      }
      // api的成功、失败的回调触发监听的Hook
      return function (...params) {
        !params.length && (params = [{}]); //兼容空参数
        let { success = () => {}, fail = () => {} } = params[0]; // 只处理第一个参数，即api参数对象
        // 指定this
        if (self) {
          success = success.bind(self);
          fail = fail.bind(self);
          beforeHook = beforeHook.bind(self);
        }
        params[0].success = (...results) => {
          successHook(prop, ...results);
          success(...results);
        };
        params[0].fail = (...errs) => {
          failHook(prop, ...errs);
          fail(...errs);
        };
        beforeHook &&
          beforeHook({
            apiName: prop,
            params
          });
        return obj[prop].apply(obj, params);
      };
    }
  };
  if (ma) {
    const originalMa = ma;
    ma = new Proxy(ma, handler);
    // 返回方法：用于撤销代理
    return () => {
      ma = originalMa;
    };
  }
}

const API_STATUS = {
  NOT_EXECUTED: 'not-executed', // 未执行
  EXECUTING: 'executing', // 执行中
  SUCCESS: 'success', // 成功
  FAIL: 'fail' // 失败
};

module.exports = {
  proxyMaApi,
  API_STATUS
};
