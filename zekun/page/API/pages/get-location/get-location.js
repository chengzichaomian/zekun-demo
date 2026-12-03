var util = require('../../../util/util')
var formatLocation = util.formatLocation

Page({
  data: {
    hasLocation: false
  },
  getLocation: () => {
    ma.getLocation({
      success: function (res) {
        console.log(res)
        this.setData({
          hasLocation: true,
          location: formatLocation(res.longitude, res.latitude)
        })
      }
    })
  },
  clear: function () {
    this.setData({
      hasLocation: false
    })
  }
})