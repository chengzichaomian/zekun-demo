const i18n = getI18nInstance();

Page({
  data: {
    list: [
      {
        id: 'form',
        name: '表单组件',
        open: true,
        pages: [
          {
            name: 'button',
            id: 'buttonPage',
          },
          {
            name: 'empty',
            id: 'emptyPage',
          },
          {
            name: 'field',
            id: 'field',
          },
          {
            name: 'toast',
            id: 'toast',
          },
          {
            name: 'loading',
            id: 'loading',
          },
          {
            name: 'overlay',
            id: 'overlay',
          },
          {
            name: 'popup',
            id: 'popup',
          },
          {
            name: 'icon',
            id: 'icon',
          },
          {
            name: 'progress',
            id: 'progress',
          },
          {
            name: 'tag',
            id: 'tag',
          },
          {
            name: 'cell',
            id: 'cell',
          },
          {
            name: 'cell-group',
            id: 'cell-group',
          },
          {
            name: 'row-col',
            id: 'row-col',
          },
          {
            name: 'radio',
            id: 'radio',
          },
          {
            name: 'checkbox',
            id: 'checkbox',
          },
          {
            name: 'image',
            id: 'image',
          },
          {
            name: 'stepper',
            id: 'stepper',
          },
          {
            name: 'dialog',
            id: 'dialog',
          },
          {
            name: 'steps',
            id: 'steps',
          },
          {
            name: 'sticky',
            id: 'sticky',
          },
          {
            name: 'title-bar',
            id: 'title-bar',
          },
          {
            name: 'tab',
            id: 'tab',
          },
          {
            name: 'switch',
            id: 'switch',
          },
          {
            name: 'sidebar',
            id: 'sidebar',
          },
          {
            name: 'divider',
            id: 'divider',
          },
          {
            name: 'slider',
            id: 'slider',
          },
        ],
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
