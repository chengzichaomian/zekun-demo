const i18n = getI18nInstance();

Page({
  data: {
    list: [
      {
        id: 'open-api',
        name: '开放接口',
        open: false,
        pages: [
          {
            zh: '发起支付',
            url: 'trade-pay/trade-pay',
            id: 'tradePay'
          },
          {
            zh: '授权',
            url: 'authorize/authorize',
            id: 'authorize'
          },
          {
            zh: '设置',
            url: 'get-setting/get-setting',
            id: 'getSetting'
          },
          {
            zh: '自定义API',
            url: 'customtest/customtest',
            id: 'customtest'
          },
        ]
      },
      {
        id: 'base',
        name: '基础',
        open: false,
        pages: [
          {
            zh: '应用级事件',
            url: 'application-event/application-event',
            id: 'applicationEvent'
          },
          {
            zh: '获取系统信息',
            url: 'get-system-info/get-system-info',
            id: 'getSystemInfo'
          },
          {
            zh: '获取系统设置',
            url: 'get-system-setting/get-system-setting',
            id: 'getSystemSetting'
          },
          {
            zh: '获取状态栏高度',
            url: 'get-status-bar-height/get-status-bar-height',
            id: 'getStatusBarHeight'
          },
          {
            zh: '同步获取系统信息',
            url: 'get-system-info-sync/get-system-info-sync',
            id: 'getSystemInfoSync'
          },
          {
            zh: '同步获取启动参数',
            url: 'get-launch-options-sync/get-launch-options-sync',
            id: 'getLaunchOptionsSync'
          },
          {
            zh: '用户登录',
            url: 'user-login/user-login',
            id: 'userLogin'
          },
          {
            zh: 'canIUse',
            url: 'canIUse/canIUse',
            id: 'canIUse'
          },
          {
            zh: '支付',
            url: 'payment/payment/payment',
            id: 'payment'
          },
          {
            zh: 'base64字符串和Arraybuffer对象互转',
            url: 'base64-arraybuffer/base64-arraybuffer',
            id: 'base64Arraybuffer'
          }
        ]
      },
      {
        id: 'route',
        name: '路由',
        open: false,
        pages: [
          {
            zh: '页面跳转',
            url: 'navigator/navigator',
            id: 'navigator'
          },
          {
            zh: '跳转第三方小程序',
            url: 'navigate-to-mini-program/navigate-to-mini-program',
            id: 'navigate-to-mini-program'
          },
          {
            zh: '打开第三方应用',
            url: 'goto-browser/goto-browser',
            id: 'gotoBrowser'
          },
          {
            zh: '退出当前小程序',
            url: 'exit-mini-program/exit-mini-program',
            id: 'exit-mini-program'
          }
        ]
      },
      {
        id: 'page',
        name: 'UI',
        open: false,
        pages: [
          {
            zh: '下拉刷新',
            url: 'pull-down-refresh/pull-down-refresh',
            id: 'pullDownRefresh'
          },
          {
            zh: '显示模态弹窗',
            url: 'modal/modal',
            id: 'modal'
          },
          {
            zh: '显示消息提示框',
            url: 'toast/toast',
            id: 'toast'
          },
          {
            zh: '显示Loading提示框',
            url: 'loading/loading',
            id: 'loading'
          },
          {
            zh: '设置界面标题',
            url: 'set-navigation-bar-title/set-navigation-bar-title',
            id: 'setNavigationBarTitle'
          },
          {
            zh: '设置导航条颜色',
            url: 'set-navigation-bar-color/set-navigation-bar-color',
            id: 'setNavigationBarColor'
          },
          {
            zh: '设置胶囊样式',
            url: 'capsule-style/capsule-style',
            id: 'capsuleStyle'
          },
          {
            zh: '设置胶囊是否显示',
            url: 'set-capsule-show/set-capsule-show',
            id: 'setCapsuleShow'
          },
          {
            zh: '背景设置',
            url: 'set-background/set-background',
            id: 'setBackground'
          },
          {
            zh: '设置tabBar',
            url: 'set-tab-bar/set-tab-bar',
            id: 'setTabBar'
          },
          {
            zh: '显示操作菜单',
            url: 'show-action-sheet/show-action-sheet',
            id: 'showActionSheet'
          },
          {
            zh: '获取菜单按钮的布局位置信息',
            url: 'getMenuButtonBoundingClientRect/getMenuButtonBoundingClientRect',
            id: 'getMenuButtonBoundingClientRect'
          },
          {
            zh: 'MAML节点信息',
            url: 'create-selector-query/create-selector-query',
            id: 'creatSelectorQuery'
          },
          {
            zh: '滚动',
            url: 'pageScrollTo/pageScrollTo',
            id: 'pageScrollTo'
          }
        ]
      },
      {
        id: 'device',
        name: '设备',
        open: false,
        pages: [
          {
            zh: '网络',
            url: 'network/network',
            id: 'network'
          },
          {
            zh: '陀螺仪',
            url: 'gyroscope/gyroscope',
            id: 'gyroscope'
          },
          {
            zh: '扫码',
            url: 'scanCode/scanCode',
            id: 'scanCode'
          },
          {
            zh: '振动',
            url: 'vibrate/vibrate',
            id: 'vibrate'
          },
          {
            zh: '选择联系人',
            url: 'chooseContact/chooseContact',
            id: 'chooseContact'
          },
          {
            zh: '获取网络类型',
            url: 'get-network-type/get-network-type',
            id: 'getNetworkType'
          },
          {
            zh: '性能',
            url: 'memory-warning/memory-warning',
            id: 'memoryWarning'
          },
          {
            zh: '打电话',
            url: 'make-phone-call/make-phone-call',
            id: 'makePhoneCall'
          },
          {
            zh: '获取手机设备电量',
            url: 'get-battery-info/get-battery-info',
            id: 'getBatteryInfo'
          },
          {
            zh: '屏幕亮度',
            url: 'screen-brightness/screen-brightness',
            id: 'screenBrightness'
          },
          {
            zh: '隐藏键盘',
            url: 'hideKeyboard/hideKeyboard',
            id: 'hideKeyboard'
          },
          {
            zh: '监听键盘高度变化',
            url: 'keyboard-height-change/keyboard-height-change',
            id: 'keyboardHeightChange'
          },
          {
            zh: '蓝牙',
            url: 'bluetooth/bluetooth',
            id: 'bluetooth'
          },
          {
            zh: '剪切板',
            url: 'clipboard-data/clipboard-data',
            id: 'clipboardData'
          }
        ]
      },
      {
        id: 'network',
        name: '网络',
        open: false,
        pages: [
          {
            zh: '网络请求',
            url: 'request/request',
            id: 'request'
          },
          {
            zh: 'WebSocket',
            url: 'websocket/websocket',
            id: 'websocket'
          },
          {
            zh: '下载文件',
            url: 'downloadFile/downloadFile',
            id: 'downloadFile'
          },
          {
            zh: '文件下载任务',
            url: 'downloadTask/downloadTask',
            id: 'downloadTask'
          },
          {
            zh: '上传文件',
            url: 'uploadFile/uploadFile',
            id: 'uploadFile'
          }
        ]
      },
      {
        id: 'media',
        name: '媒体',
        open: false,
        pages: [
          {
            zh: '图片',
            url: 'mediaImage/mediaImage',
            id: 'mediaImage'
          },
          {
            zh: '视频',
            url: 'media-video/media-video',
            id: 'media-video'
          },
          {
            zh: '录音',
            url: 'recorder-manager/recorder-manager',
            id: 'recorder-manager'
          },
          {
            zh: '获取图片信息',
            url: 'get-image-info/get-image-info',
            id: 'getImageInfo'
          },
          {
            zh: '压缩图片',
            url: 'compressImage/compressImage',
            id: 'compressImage'
          },
          {
            zh: '文件',
            url: 'file/file',
            id: 'file'
          },
          {
            zh: '文档打开',
            url: 'open-document/open-document',
            id: 'openDocument'
          },
          {
            zh: '文件操作',
            url: 'fileOperation/fileOperation',
            id: 'fileOperation'
          },
          {
            zh: '加载网络字体',
            url: 'load-font-face/load-font-face',
            id: 'load-font-face'
          }
        ]
      },
      {
        id: 'location',
        name: '定位',
        open: false,
        pages: [
          {
            zh: '获取地理位置',
            url: 'get-location/get-location',
            id: 'getLocation'
          }
        ]
      },
      {
        id: 'cache',
        name: '数据',
        pages: [
          {
            zh: '本地存储',
            url: 'storage/storage',
            id: 'storage'
          },
          {
            zh: '同步本地存储',
            url: 'storage-sync/storage-sync',
            id: 'storagesync'
          },
          {
            zh: '指标上报',
            url: 'report-performance/report-performance',
            id: 'report-performance'
          },
          {
            zh: '日志上报',
            url: 'report-log/report-log',
            id: 'report-log'
          },
          {
            zh: '自定义埋点',
            url: 'report-event/report-event',
            id: 'report-event'
          }
        ]
      }
    ],
    isSetTabBarPage: false
  },
  onShow: function () {
    this.leaveSetTabBarPage();
    ma.setTabBarItem({
      index: 0,
      text: i18n.t('component')
    });
    ma.setTabBarItem({
      index: 1,
      text: i18n.t('ui')
    });
    ma.setTabBarItem({
      index: 2,
      text: i18n.t('api')
    });
    ma.setTabBarItem({
      index: 3,
      text: i18n.t('framework')
    });
  },
  onHide() {
    this.leaveSetTabBarPage();
  },
  kindToggle: function (e) {
    var id = e.currentTarget.id,
      list = this.data.list;
    for (var i = 0, len = list.length; i < len; ++i) {
      if (list[i].id == id) {
        if (list[i].url) {
          ma.navigateTo({
            url: 'pages/' + list[i].url
          });
          return;
        }
        list[i].open = !list[i].open;
      } else {
        list[i].open = false;
      }
    }
    this.setData({
      list: list
    });
  },
  enterSetTabBarPage() {
    this.setData({
      isSetTabBarPage: true
    });
  },
  leaveSetTabBarPage() {
    this.setData({
      isSetTabBarPage: false
    });
  }
});
