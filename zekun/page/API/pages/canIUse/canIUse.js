Page({
  data: {
    success: '',
    popcom: ''
  },
  popapi1: function () {
    this.data.success = ma.canIUse('request.object.method.GET') ? true : false
    this.setData({
      success: this.data.success
    })
  },
  popapi2: function () {
    this.data.success = ma.canIUse('request.object.method.OPTI') ? true : false
    this.setData({
      success: this.data.success
    })
  },
  popapi3: function () {
    this.data.success = ma.canIUse('request.object.method') ? true : false
    this.setData({
      success: this.data.success
    })
  },
  popapi4: function () {
    this.data.success = ma.canIUse('request.object.meth') ? true : false
    this.setData({
      success: this.data.success
    })
  },
  popapi5: function () {
    this.data.success = ma.canIUse('request.object') ? true : false
    this.setData({
      success: this.data.success
    })
  },
  popapi6: function () {
    this.data.success = ma.canIUse('request.obj') ? true : false
    this.setData({
      success: this.data.success
    })
  },
  popapi7: function () {
    this.data.success = ma.canIUse('request') ? true : false
    this.setData({
      success: this.data.success
    })
  },
  popapi8: function () {
    this.data.success = ma.canIUse('reque') ? true : false
    this.setData({
      success: this.data.success
    })
  },


  popcom1: function () {
    this.data.popcom = ma.canIUse('button.size.default') ? true : false
    this.setData({
      popcom: this.data.popcom
    })
  },
  popcom2: function () {
    this.data.popcom = ma.canIUse('button.size.defau') ? true : false
    this.setData({
      popcom: this.data.popcom
    })
  },
  popcom3: function () {
    this.data.popcom = ma.canIUse('button.size') ? true : false
    this.setData({
      popcom: this.data.popcom
    })
  },
  popcom4: function () {
    this.data.popcom = ma.canIUse('button.si') ? true : false
    this.setData({
      popcom: this.data.popcom
    })
  },
  popcom5: function () {
    this.data.popcom = ma.canIUse('button') ? true : false
    this.setData({
      popcom: this.data.popcom
    })
  },
  popcom6: function () {
    this.data.popcom = ma.canIUse('butt') ? true : false
    this.setData({
      popcom: this.data.popcom
    })
  }



})

