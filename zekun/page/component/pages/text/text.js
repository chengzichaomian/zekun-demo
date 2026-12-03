var texts = [
  '4月开始，项目人力逐步投入技术分析',
  '5月21日，内部投票确定项目&nbsp;&lt;&gt;&amp;&apos;&ensp;&emsp;代号:zekun',
  '5月27日，首次内部ShowCase',
  '......'
]

Page({
  data: {
    text: '3月17日，端测小程序技术项目正式立项',
    canAdd: true,
    canRemove: false,
    decode:false,
    userSelect:false
  },
  extraLine: ['3月17日，端测小程序技术项目正式立项'],
  add: function (e) {
    var that = this
    this.extraLine.push(texts[this.extraLine.length])
    this.setData(
      {
        text: this.extraLine.join('\n'),
        canAdd: this.extraLine.length < texts.length,
        canRemove: this.extraLine.length > 0
      },
      function (res) {
        console.log('setData Callback', res)
      }
    )
    setTimeout(function () {
      that.setData({
        scrollTop: 99999
      })
    }, 0)
  },
  remove: function (e) {
    var that = this
    if (this.extraLine.length > 0) {
      this.extraLine.pop()
      this.setData({
        text: this.extraLine.join('\n'),
        canAdd: this.extraLine.length < texts.length,
        canRemove: this.extraLine.length > 0
      })
    }
    setTimeout(function () {
      that.setData({
        scrollTop: 99999
      })
    }, 0)
  },
  setDecode:function(e){
    this.setData({
      decode:true
    })
  },
  setUserSelect:function(e){
    this.setData({
      userSelect:true
    })
  }
})
