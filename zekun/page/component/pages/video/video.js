function getRandomColor() {
  const rgb = []
  for (let i = 0; i < 3; ++i) {
    let color = Math.floor(Math.random() * 256).toString(16)
    color = color.length == 1 ? '0' + color : color
    rgb.push(color)
  }
  return '#' + rgb.join('')
}

Page({
  onReady: function (res) {
    this.videoContext = ma.createVideoContext('myVideo')
  },
  data: {
    src: 'https://assets.example.com/media',
    autoplay: false,
    position: '',
    inputValue: '',
    controls: true,
    hidden: false,
    objectFit: 'contain',
    muted: false,
    loop: false,
    poster: 'https://assets.example.com/media',
    showFullscreenBtn: true
  },
  bindInput: function (e) {
    this.setData({
      position: e.detail.value
    })
  },
  play: function () {
    this.videoContext.play()
  },
  pause: function () {
    this.videoContext.pause()
  },
  seek: function () {
    this.videoContext.seek(this.data.position)
  },
  stop: function () {
    this.videoContext.stop()
  },


  binderror: function (e) {
    console.log('video 视频错误信息:')
    console.log(e.detail.errMsg)
  },
  bindplay: function () {
    console.log('video 播放开始')
  },
  bindpause: function () {
    console.log('video 播放暂停')
  },
  bindended: function () {
    console.log('video 播放结束')
  },
  bindtimeupdate: function (e) {
    console.log('video 当前进度:' + e.detail.currentTime)
  },
  bindtimeupdate: function () {
    console.log('video 播放停止')
  }
})
