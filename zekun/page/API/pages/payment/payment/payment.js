let _this
let outData = {
  detail: '',
}
let test1 = function () {
  console.log('aaa')
  _this.setData({
    detail: _this.data.detail + '\r\n' + 'onAppShow:ok',
  })
}
let test2 = function () {
  console.log('bbb')
  _this.setData({
    detail: _this.data.detail + '\r\n' + 'onAppHide:ok',
  })
}
let test3 = function (res) {
  console.log('ccc')
  console.log(res);
  _this.setData({
    detail: _this.data.detail + '\r\n' + 'onError:ok',
  })
}
Page({
  data: outData,
  onLoad () {
    _this = this
  },
  onAppShow () {
    _this.setData({
      detail: _this.data.detail + '\r\n' + 'onAppShow注册监听',
    })
    ma.onAppShow(test1)
  },

  offAppShow () {
    _this.setData({
      detail: _this.data.detail + '\r\n' + 'offAppShow取消监听',
    })
    ma.offAppShow(test1)
  },

  onAppHide () {
    _this.setData({
      detail: _this.data.detail + '\r\n' + 'onAppHide注册监听',
    })
    ma.onAppHide(test2)
  },

  offAppHide () {
    _this.setData({
      detail: _this.data.detail + '\r\n' + 'offAppHide取消监听',
    })
    ma.offAppHide(test2)
  },

  onError () {
    _this.setData({
      detail: _this.data.detail + '\r\n' + 'onError注册监听',
    })
    ma.onError(test3)
  },

  offError () {
    _this.setData({
      detail: _this.data.detail + '\r\n' + 'offError取消监听',
    })
    ma.offError(test3)
  },

  Error () {
    _this.setData({
      detail: _this.data.detail + '\r\n' + 'Error抛出错误',
    })
    // maa 错误
    maa.offAppHide();
  },

  invokePay () {
    ma.tradePay({
      tradeNO: 'this is tradeNO',
      orderStr: 'this is orderStr',
      sign: 'this is sign',
      extendParam: 'this is extendParam',
      success: (res) => {
        console.log({ res });
        ma.showModal({
          content: JSON.stringify(res),
          showCancel: true,
          title: '支付成功'
        });
      },
      fail: (err) => {
        console.log({ err });
        ma.showModal({
          content: JSON.stringify(res),
          showCancel: true,
          title: '支付失败'
        });
      }
    });
  }
})
