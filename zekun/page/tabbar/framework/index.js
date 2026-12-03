const i18n = getI18nInstance();

Page({
  data: {
    list: [
      {
        id: 'sjs',
        name: 'sjs',
        open: false,
        pages: ['sjs-filter', 'sjs-drag'],
      },
      {
        id: 'custom',
        name: '自定义组件',
        open: false,
        pages: ['customComponent', 'communication', 'relations'],
      },
      {
        id: 'language',
        name: '国际化语言',
        open: false,
        pages: ['zekun-i18n'],
      },
      {
        id: 'typical-scenario',
        name: '典型场景',
        open: false,
        pages: ['get-location-auth'],
      },
    ],
  },
  onShow: function () {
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
  kindToggle: function (e) {
    var id = e.currentTarget.id,
      list = this.data.list;
    for (var i = 0, len = list.length; i < len; ++i) {
      if (list[i].id == id) {
        list[i].open = !list[i].open;
      } else {
        list[i].open = false;
      }
    }
    this.setData({
      list: list,
    });
  },
});
