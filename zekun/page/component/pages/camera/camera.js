const format = (res) => JSON.stringify(res, null, 4);
Page({
  data: {
    src: '',
    showText:'',
    position: 'back',
    flash: 'off',
    videoSrc:'',
    sliderMax:100,
    info: ''
  },
  slider2change(res){
    const ctx = ma.createCameraContext()
    let zoom=parseInt(res.detail.value)
    ctx.setZoom({
      zoom:zoom,
      success:(res)=>{
        console.log('设置zoom',res.zoom);
        this.setData({
          info: format(res)
        })
        ma.showToast({
          title: '设置zoom成功',
          icon: 'success'
        })
      },
      fail:(res)=>{
        console.log('设置zoom fail');
        this.setData({
          info: format(res)
        })
        ma.showToast({
          title: '设置zoom失败',
          icon: 'error'
        })
      },
      complete:(res) => {
        console.log('设置zoom完成');
      }
    })
  },
  initdone(res){
    this.setData({
      sliderMax:res.detail.maxZoom
    })
  },
  takePhoto() {
    const ctx = ma.createCameraContext()
    ctx.takePhoto({
      quality: 'high',
      success: (res) => {
        this.setData({
          src: res.tempImagePath,
          info: format(res),
        })
      },
      fail: (res) => {
        this.setData({
          info: format(res)
        })
      }
    })
  },
  takePosition() {
    if (this.data.position === 'front') {
      this.setData({
        position: 'back',
      })
    } else {
      this.setData({
        position: 'front'
      })
    }
  },
  startRecord(){
    const ctx = ma.createCameraContext();
    ctx.startRecord({
      timeoutCallback:(res)=>{
        ma.showToast({
          title: '录像定时结束',
          icon: 'success'
        })
        this.setData({
          src: res.tempThumbPath,
          info: format(res),
        })
        this.setData({
          videoSrc: res.tempVideoPath
        })
      },
      success:(res)=>{
        console.log(res);
        this.setData({
          info: format(res)
        })
        console.log('录像启动成功');
        ma.showToast({
          title: '录像启动成功',
          icon: 'success'
        })
      },
      fail (res) {
        console.log(res)
        this.setData({
          info: format(res)
        })
        console.log('录像启动失败');
        ma.showToast({
          title: '录像启动失败',
          icon: 'error'
        })
      },
      complete (res) {
        console.log('录像启动完成');
        console.log(res)
       }
    })
  },
  stopRecord(){
    const ctx = ma.createCameraContext();
    ctx.stopRecord({
      success:(res)=>{
        console.log(res);
        this.setData({
          info: format(res)
        })
        console.log('录像结束成功');
        ma.showToast({
            title: res.tempVideoPath,
            icon: 'success'
        }),
        this.setData({
          src: res.tempThumbPath,
          info: format(res),
        })
        this.setData({
          videoSrc: res.tempVideoPath
        })
      },
      fail (res) {
        console.log(res)
        this.setData({
          info: format(res)
        })
        console.log('录像结束失败');
        ma.showToast({
          title: '录像结束失败',
          icon: 'error'
        })
      },
      complete (res) {
        console.log(res)
        console.log('录像结束完成');
      }
    })
  },
  takeFlash() {
    this.setData({
      flash: 'on'
    })
  },
  error: function(e) {
    console.log('camera error:1111111')
    console.log(e.detail.errMsg)
    this.setData({
      info: format(e)
    })
  },
  stop: function(e) {
    console.log('camera stop:stopstop')
    this.setData({
      info: format(res)
    })
    console.log(e.detail.errMsg)
  },
  recorderror: function(e) {
    ma.showToast({
      title: 'camera recorderror',
      icon: 'error'
    })
    console.log(e.detail.errMsg)
    console.log(e.detail.tempThumbPath)
    console.log(e.detail.tempVideoPath)
    this.setData({
      src: e.detail.tempThumbPath
    })
    this.setData({
      videoSrc: e.detail.tempVideoPath
    })
    this.setData({
      info: format(e.detail)
    })
  },
  login: function(e) {
    console.log(e)
    ma.login();
  },

  getUserInfo: function(e) {
    let params = {
      "name": "zhangsan",
      "gender": "male" 
    }
    ma.getUserInfo({
      params,
      success:(res) => {
        console.log(format(res))
        this.setData({
          info: "success," + format(res)
        })
      },
      fail:(error) => {
        console.log(format(error))
        this.setData({
          info: "fail," + format(error)
        })
      },
      complete:(res) => {
        console.log(format(res))
      }
    })
  },

  requestPayment: function(e) {
    let params = {
      "name": "zhangsan",
      "gender": "male", 
      "payMoney": "1000", 
      "wechat": "yes"
    }
    ma.requestPayment({
      params,
      success:(res) => {
        console.log(format(res))
        this.setData({
          info: "支付成功," + format(res)
        })
      },
      fail:(error) => {
        ma.showToast({
          title: '支付失败',
          icon: 'error'
        })

        console.log(format(error))
        this.setData({
          info: "fail," + format(error)
        })
      },
      complete:(res) => {
        console.log(format(res))
      }
    })
  },
  sdkVer: function(e) {
    let params = {
      "name": "zhangsan",
      "gender": "male" 
    }
    ma.getSdkVer({
      params,
      success:(res) => {
        console.log(format(res))
        this.setData({
          info: "getSdkVer success," + format(res)
        })
      },
      fail:(error) => {
        console.log(format(error))
        this.setData({
          info: "getSdkVer fail," + format(error)
        })
      },
      complete:(res) => {
        console.log(format(res))
      }
    })
  },
  logPath: function(e) {
    let params = {
      "name": "zhangsan",
      "gender": "male" 
    }
    ma.getLogPath({
      params,
      success:(res) => {
        console.log(format(res))
        this.setData({
          info: "getLogPath success," + format(res)
        })
      },
      fail:(error) => {
        console.log(format(error))
        this.setData({
          info: "getLogPath fail," + format(error)
        })
      },
      complete:(res) => {
        console.log(format(res))
      }
    })
  },
  startPay: function(e) {
    let params = {
      "name": "zhangsan",
      "gender": "male" 
    }
    ma.startPay({
      params,
      success:(res) => {
        console.log(format(res))
        this.setData({
          info: "startPay success," + format(res)
        })
      },
      fail:(error) => {
        console.log(format(error))
        this.setData({
          info: "startPay fail," + format(error)
        })
      },
      complete:(res) => {
        console.log(format(res))
      }
    })
  },

  check: function(e) {
    let params = {
      "name": "zhangsan",
      "gender": "male" 
    }
    ma.checkSession({
      params,
      success:(res) => {
        console.log(format(res))
        this.setData({
          info: "checkSession success," + format(res)
        })
      },
      fail:(error) => {
        console.log(format(error))
        this.setData({
          info: "startPay fail,"  + format(error)
        })

        ma.login();
      },
      complete:(res) => {
        console.log(format(res))
      }
    })
  },
})
