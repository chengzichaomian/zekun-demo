
var pageObject = {
  data: {
    timestamp: new Date().getTime()
  },
  getTime: function() {
    this.setData({
      timestamp: new Date().getTime()
    })
  }
}

Page(pageObject)
