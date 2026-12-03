let test = function () {
  console.log('app hide');
};

let locales = {
  defaultLocale: 'zh-CN',
};
initI18n(locales);

const i18n = getI18nInstance();

require('./page/util/mixins'); // 实现混入支持

App({
  onLaunch: function () {
    console.log('App中测试i18n获取实例：' + i18n.t('ui'));
    i18n.onLocaleChange((locale) => {
      console.log('current locale:' + locale);
    });
    ma.getSystemInfo({
      success: (result) => {
        i18n.setLocale(result.language);
        ma.setTabBarItem({
          index: 0,
          text: i18n.t('component'),
        });
        ma.setTabBarItem({
          index: 1,
          text: i18n.t('ui'),
        });
        ma.setTabBarItem({
          index: 2,
          text: i18n.t('api'),
        });
        ma.setTabBarItem({
          index: 3,
          text: i18n.t('framework'),
        });
      },
    });
    ma.request({
      url: 'https://assets.example.com/dsl_multilanguage_french.json',
      success(res) {
        console.log('json数据', res);
        i18n.mergeLocaleMessage('zh-CN', res.data);
      },
    });
    // 版本更新
    let self = this;
    const updateManager = ma.getUpdateManager();
    updateManager.onCheckForUpdate(function (res) {
      // 请求完新版本信息的回调
      console.log(res.hasUpdate);
    });
    updateManager.onUpdateReady(function () {
      ma.showModal({
        title: '更新提示',
        content: '新版本已经准备好，是否重启应用？',
        success: function (res) {
          if (res.confirm) {
            // 新的版本已经下载好，调用 applyUpdate 应用新版本并重启
            updateManager.applyUpdate();
          }
        },
      });
    });
    updateManager.onUpdateFailed(function () {
      console.log('新版本下载失败');
    });
  },
  globalData: {},
  onHide: function () {
    test();
  },
});
