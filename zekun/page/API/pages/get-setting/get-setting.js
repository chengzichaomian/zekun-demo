Page({
  data: {
    accountInfo: {},
    // 授权列表
    items: [
      // 有效授权列表
      { name: 'scope.location', value: 'scope.location' },
      { name: 'scope.camera', value: 'scope.camera' },
      { name: 'scope.photosAlbums', value: 'scope.photosAlbums' },
      { name: 'scope.contacts', value: 'scope.contacts' },
      { name: 'scope.record', value: 'scope.record' },
      { name: 'scope.jumpMiniApp', value: 'scope.jumpMiniApp' },
      { name: 'scope.gotoBrowser', value: 'scope.gotoBrowser' },
      { name: 'scope.bluetooth', value: 'scope.bluetooth' },
      { name: 'scope.payment', value: 'scope.payment' },
      { name: 'scope.video', value: 'scope.video' },
      { name: 'scope.AUTH_BASE', value: 'scope.AUTH_BASE' },
      { name: 'scope.AUTH_USER', value: 'scope.AUTH_USER' },
      { name: 'scope.SEND_MESSAGE', value: 'scope.SEND_MESSAGE' },
      { name: 'scope.USER_NICKNAME', value: 'scope.USER_NICKNAME' },
      { name: 'scope.USER_NAME', value: 'scope.USER_NAME' },
      { name: 'scope.USER_LOGIN_ID', value: 'scope.USER_LOGIN_ID' },
      { name: 'scope.PLAINTEXT_USER_LOGIN_ID', value: 'scope.PLAINTEXT_USER_LOGIN_ID' },
      { name: 'scope.HASH_LOGIN_ID', value: 'scope.HASH_LOGIN_ID' },
      { name: 'scope.USER_AVATAR', value: 'scope.USER_AVATAR' },
      { name: 'scope.USER_GENDER', value: 'scope.USER_GENDER' },
      { name: 'scope.USER_BIRTHDAY', value: 'scope.USER_BIRTHDAY' },
      { name: 'scope.USER_NATIONALITY', value: 'scope.USER_NATIONALITY' },
      { name: 'scope.USER_CONTACTINFO', value: 'scope.USER_CONTACTINFO' },
      { name: 'scope.USER_ADDRESS', value: 'scope.USER_ADDRESS' },
      { name: 'scope.PLAINTEXT_MOBILE_PHONE', value: 'scope.PLAINTEXT_MOBILE_PHONE' },
    // 无效授权列表
      { name: 'location', value: 'location' },
      { name: 1, value: 1 },
      { name: 'Asdfw234', value: 'Asdfw234' },
      { name: '无效权限Abd', value: '无效权限Abd' }
    ],
    checkedScopes: [],
    // 用来展示api的执行结果
    apiTimeStamp: new Date().toLocaleDateString(),
    apiResult: ''
  },
  onReady() {
    // 设置状态
    this.setData({
      apiResult: this._formatData({
        apiStatus: 'not-executed'
      })
    });
  },
 
  authorize () {
    const apiName = 'authorize';
    const { _updateApiResult } = this;
    _updateApiResult(apiName, 'executing');
    ma.authorize({
      scope: 'scope.photosAlbums',
      success: (res) => {
        console.log({ res });
        _updateApiResult(apiName, 'success', res);
      },
      fail: (res) => {
        console.log({ res });
        _updateApiResult(apiName, 'fail', res);
      }
    })
  },
  authorize_loc () {
    const apiName = 'authorize';
    const { _updateApiResult } = this;
    _updateApiResult(apiName, 'executing');
    ma.authorize({
      scope: 'scope.location',
      success: (res) => {
        console.log({ res });
        _updateApiResult(apiName, 'success', res);
      },
      fail: (res) => {
        console.log({ res });
        _updateApiResult(apiName, 'fail', res);
      },
      complete: (res) => {
        console.log({ res });
        _updateApiResult(apiName, 'complete', res);
      }
    })
  },
  authorize_cam () {
    const apiName = 'authorize';
    const { _updateApiResult } = this;
    _updateApiResult(apiName, 'executing');
    ma.authorize({
      scope: 'scope.camera',
      success: (res) => {
        console.log({ res });
        _updateApiResult(apiName, 'success', res);
      },
      fail: (res) => {
        console.log({ res });
        _updateApiResult(apiName, 'fail', res);
      }
    })
  },
  getSetting () {
    const apiName = 'getSetting';
    const { _updateApiResult } = this;
    _updateApiResult(apiName, 'executing');
    ma.getSetting({
      success: (res) => {
        console.log({ res });
        _updateApiResult(apiName, 'success', res);
      },
      fail: (res) => {
        console.log({ res });
        _updateApiResult(apiName, 'fail', res);
      }
    })
  },
  openSetting () {
    const apiName = 'openSetting';
    const { _updateApiResult } = this;
    _updateApiResult(apiName, 'executing');
    ma.openSetting({
      success: (res) => {
        console.log({ res });
        _updateApiResult(apiName, 'success', res);
      },
      fail: (res) => {
        console.log({ res });
        _updateApiResult(apiName, 'fail', res);
      }
    })
  },

  deauthorize() {
    const apiName = 'deauthorize';
    const { _updateApiResult } = this;
    _updateApiResult(apiName, 'executing');
    ma.deauthorize({
      success: (res) => {
        console.log({ res });
        _updateApiResult(apiName, 'success', res);
      },
      fail: (err) => {
        console.log({ err });
        _updateApiResult(apiName, 'fail', err);
      }
    });
  },

  cancelAuthorize() {
    const apiName = 'cancelAuthorize';
    const { checkedScopes } = this.data;
    const { _updateApiResult } = this;
    _updateApiResult(apiName, 'executing');
    console.log(checkedScopes)
    
    ma.cancelAuthorize({
      scopes: checkedScopes,
      success: (res) => {
        console.log({ res });
        _updateApiResult(apiName, 'success', res);
      },
      fail: (err) => {
        console.log({ err });
        _updateApiResult(apiName, 'fail', err);
      }
    });
  },
  cancelAuthorize1() {
    const apiName = 'cancelAuthorize';
    const { _updateApiResult } = this;
    _updateApiResult(apiName, 'executing'); 
    ma.cancelAuthorize({
      success: (res) => {
        console.log({ res });
        _updateApiResult(apiName, 'success', res);
      },
      fail: (err) => {
        console.log({ err });
        _updateApiResult(apiName, 'fail', err);
      }
    });
  },
  cancelAuthorize2() {
    const apiName = 'cancelAuthorize';
    const { _updateApiResult } = this;
    _updateApiResult(apiName, 'executing'); 
    ma.cancelAuthorize({
      scopes: [],
      success: (res) => {
        console.log({ res });
        _updateApiResult(apiName, 'success', res);
      },
      fail: (err) => {
        console.log({ err });
        _updateApiResult(apiName, 'fail', err);
      }
    });
  },
  cancelAuthorize3() {
    const apiName = 'cancelAuthorize';
    const { _updateApiResult } = this;
    _updateApiResult(apiName, 'executing'); 
    ma.cancelAuthorize({
      scopes: true,
      success: (res) => {
        console.log({ res });
        _updateApiResult(apiName, 'success', res);
      },
      fail: (err) => {
        console.log({ err });
        _updateApiResult(apiName, 'fail', err);
      }
    });
  },
  // 非api相关的逻辑
  _checkboxChange(e) {
    let items = this.data.items;
    let values = e.detail.value;
    for (let i = 0, lenI = items.length; i < lenI; ++i) {
      items[i].checked = false;

      for (let j = 0, len = values.length; j < len; ++j) {
        if (items[i].value == values[j]) {
          items[i].checked = true;
          break;
        }
      }
    }
    let checkedScopes = items.filter((item) => item.checked).map((item) => item.value);
    this.setData({
      items,
      checkedScopes
    });
  },
  _formatData(data) {
    return JSON.stringify(data, null, 2);
  },
  _updateApiResult(apiName, apiStatus, result) {
    this.setData({
      apiResult: this._formatData({
        apiName,
        apiStatus,
        result
      })
    });
  }
});
