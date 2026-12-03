Page({
  mixins: [require('../../../mixins/api-proxy'), require('../../../mixins/form')],
  data: {
    targetApiNames: ['exitMiniProgram'], // 需要代理的目标api名称列表
    apiResult: {}, // api执行结果
    formData: {
      clearCache: false
    }
  },
  exitMiniProgram() {
    let { clearCache } = this.data.formData;
    clearCache = clearCache === 'true';
    console.log('clearCache', clearCache);
    ma.exitMiniProgram({
      clearCache
    });
  }
});
