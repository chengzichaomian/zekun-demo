Page({
  data: {
    userInfo: {
      // 头像地址
      avatarUrl: '',
    },
    accountInfo: {},
    // 授权列表
    items: [
      // 有效授权列表
      { name: 'AUTH_BASE', value: 'AUTH_BASE' },
      { name: 'AUTH_USER', value: 'AUTH_USER' },
      { name: 'SEND_MESSAGE', value: 'SEND_MESSAGE' },
      { name: 'USER_NICKNAME', value: 'USER_NICKNAME' },
      { name: 'USER_NAME', value: 'USER_NAME' },
      { name: 'USER_LOGIN_ID', value: 'USER_LOGIN_ID' },
      { name: 'PLAINTEXT_USER_LOGIN_ID', value: 'PLAINTEXT_USER_LOGIN_ID' },
      { name: 'HASH_LOGIN_ID', value: 'HASH_LOGIN_ID' },
      { name: 'USER_AVATAR', value: 'USER_AVATAR' },
      { name: 'USER_GENDER', value: 'USER_GENDER' },
      { name: 'USER_BIRTHDAY', value: 'USER_BIRTHDAY' },
      { name: 'USER_NATIONALITY', value: 'USER_NATIONALITY' },
      { name: 'USER_CONTACTINFO', value: 'USER_CONTACTINFO' },
      { name: 'USER_ADDRESS', value: 'USER_ADDRESS' },
      { name: 'PLAINTEXT_MOBILE_PHONE', value: 'PLAINTEXT_MOBILE_PHONE' },
      // 无效授权列表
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
  getAuthCode() {
    const apiName = 'getAuthCode';

    const { checkedScopes } = this.data;
    const { _updateApiResult } = this;
    _updateApiResult(apiName, 'executing');
    
    console.log({ checkedScopes });
    ma.getAuthCode({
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
  getOpenUserInfo() {
    const apiName = 'getOpenUserInfo';

    const { _updateApiResult } = this;
    _updateApiResult(apiName, 'executing');
    ma.getOpenUserInfo({
      success: (res) => {
        console.log({ res });
        this.setData({
          userInfo: res
        })
        _updateApiResult(apiName, 'success', res);
      },
      fail: (err) => {
        console.log({ err });
        _updateApiResult(apiName, 'fail', err);
      }
    });
  },
  autoLogin() {
    const apiName = 'autoLogin';

    const { checkedScopes } = this.data;
    const { _updateApiResult } = this;
    _updateApiResult(apiName, 'executing');
    
    console.log({ checkedScopes });
    ma.autoLogin({
      scopes: checkedScopes,
      success: (res) => {
        console.log({ res });
        this.setData({
          accountInfo: res
        })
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
