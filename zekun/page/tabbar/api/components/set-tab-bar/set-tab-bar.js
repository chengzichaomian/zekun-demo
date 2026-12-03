const defaultTabBarStyle = {
  color: '#7A7E83',
  selectedColor: '#3cc51f',
  backgroundColor: '#ffffff',
  borderStyle: 'white',
};

const defaultItemName = '接口';

Component({
  data: {
    hasSetTabBarBadge: false,
    hasShownTabBarRedDot: false,
    hasCustomedStyle: false,
    hasCustomedItem: false,
    hasHiddenTabBar: false,
  },
  detached() {
    this.removeTabBarBadge();
    this.hideTabBarRedDot();
    this.showTabBar();
    this.removeCustomStyle();
    this.removeCustomItem();
  },
  methods: {
    setTabBarBadge() {
      if (this.data.hasSetTabBarBadge) {
        this.removeTabBarBadge()
        return;
      }

      this.setData({
        hasSetTabBarBadge: true,
      })

      ma.setTabBarBadge({
        index: 1,
        text: '1234',
        success(res) {
          console.log(res.msg);
        },
        fail(err) {
          console.log(err);
        },
        complete() {
          console.log('setTabBarBadge:complete');
        },
      })
    },

    removeTabBarBadge() {
      this.setData({
        hasSetTabBarBadge: false,
      })
      
      ma.removeTabBarBadge({
        index: 1,
        success(res) {
          console.log(res.msg);
        },
        fail(err) {
          console.log(err);
        },
        complete() {
          console.log('removeTabBarBadge:complete');
        },
      })
    },

    showTabBarRedDot() {
      if (this.data.hasShownTabBarRedDot) {
        this.hideTabBarRedDot();
        return;
      }
      this.setData({
        hasShownTabBarRedDot: true,
      });
      ma.showTabBarRedDot({
        index: 2,
        success(res) {
          console.log(res.msg);
        },
        fail(err) {
          console.log(err);
        },
        complete() {
          console.log('showTabBarRedDot:complete');
        },
      });
    },

    hideTabBarRedDot() {
      this.setData({
        hasShownTabBarRedDot: false,
      });
      ma.hideTabBarRedDot({
        index: 2,
        success(res) {
          console.log(res.msg);
        },
        fail(err) {
          console.log(err);
        },
        complete() {
          console.log('hideTabBarRedDot:complete');
        },
      });
    },

    showTabBar() {
      this.setData({ hasHiddenTabBar: false });
      ma.showTabBar({
        animation: true,
        success(res) {
          console.log(res.msg);
        },
        fail(err) {
          console.log(err);
        },
        complete() {
          console.log('showTabBar:complete');
        },
      });
    },

    hideTabBar() {
      if (this.data.hasHiddenTabBar) {
        this.showTabBar();
        return;
      }
      this.setData({ hasHiddenTabBar: true });
      ma.hideTabBar({
        animation: true,
        success(res) {
          console.log(res.msg);
        },
        fail(err) {
          console.log(err);
        },
        complete() {
          console.log('hideTabBar:complete');
        },
      });
    },

    customStyle() {
      if (this.data.hasCustomedStyle) {
        this.removeCustomStyle();
        return;
      }
      this.setData({ hasCustomedStyle: true });
      ma.setTabBarStyle({
        color: '#FFF',
        selectedColor: '#f00',
        backgroundColor: '#000000',
        borderStyle: 'black',
        success(res) {
          console.log(res.msg);
        },
        fail(err) {
          console.log(err);
        },
        complete() {
          console.log('setTabBarStyle:complete');
        },
      });
    },

    removeCustomStyle() {
      this.setData({ hasCustomedStyle: false });
      ma.setTabBarStyle(defaultTabBarStyle);
    },

    customItem() {
      if (this.data.hasCustomedItem) {
        this.removeCustomItem();
        return;
      }
      this.setData({ hasCustomedItem: true });
      ma.setTabBarItem({
        index: 2,
        text: '测试',
        iconPath: '/image/icon_component.png',
        selectedIconPath: '/image/icon_component_HL.png',
        success(res) {
          console.log(res);
        },
        fail(err) {
          console.log(err);
        },
        conplete() {
          console.log('setTabBarItem:complete');
        },
      });
    },

    removeCustomItem() {
      this.setData({ hasCustomedItem: false });
      ma.setTabBarItem({
        index: 2,
        text: defaultItemName,
        iconPath: '/image/icon_API.png',
        selectedIconPath: '/image/icon_API_HL.png',
      });
    },
  },
});
