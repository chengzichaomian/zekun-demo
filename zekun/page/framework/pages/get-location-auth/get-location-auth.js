var util = require('../../../util/util')
var formatLocation = util.formatLocation

Page({
  data: {
    hasLocation: false,
    location: ''
  },
  getLocation: function() {
    this.requestLocation();
  },
  clearLocation: function() {
    this.setData({
      hasLocation: false,
      location: ''
    });
  },
  requestLocation: function() {
    ma.getLocation({
      success: this.successHandler,
      fail: this.failHandler
    });
  },
  successHandler: function(res) {
    this.setData({
      hasLocation: true,
      location: formatLocation(res.longitude, res.latitude)
    });
  },
  failHandler: function(res) {
    if (res.errno === 701003) {
      this.showModalForSystemPermission();
    } else if (res.errno === 701004) {
      this.showModalForDemoAppPermission();
    } else if (res.errno === 701000 || res.errno === 701001) {
      this.showModalForAppPermission();
    }
  },
  showModalForSystemPermission: function() {
    ma.showModal({
      title: '请打开系统位置权限',
      content: '请前往【设置】->【隐私】->【定位服务】中打开位置权限',
    });
  },
  showModalForDemoAppPermission: function() {
    ma.showModal({
      title: '请打开Demo app位置权限',
      content: '请前往【设置】中打开Demo app位置权限',
      success: function(modalRes) {
        if (modalRes.confirm) {
          ma.gotoBrowser({
            openUrl: "app-settings:" // 该URL Scheme仅支持IOS，安卓请做对应替换
          });
        }
      }
    });
  },
  showModalForAppPermission: function() {
    ma.showModal({
      title: '开启小程序位置权限',
      content: '请在小程序设置中打开位置权限',
      success: function(modalRes) {
        if (modalRes.confirm) {
          ma.openSetting({
            success: function(settingRes) {
              console.log(settingRes.authSetting);
            }
          });
        }
      }
    });
  }
})