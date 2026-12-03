var pageData = {}
for (var i = 1; i <= 7; ++i) {
  (function (index) {
    pageData['slider' + index + 'change'] = function (e) {
      this.setData({
        
        isChange: e.detail.value
        
      })
      console.log('slider' + index + '发生change事件，携带值为', e.detail.value);
    }
    pageData['slider' + index + 'changing'] = function (e) {
      this.setData({
        isChanging: e.detail.value
      })
      console.log('slider' + index + '发生changing事件，携带值为', e.detail.value);
    }
  })(i)
}
Page(pageData)
