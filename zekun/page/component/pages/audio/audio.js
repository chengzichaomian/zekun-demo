Page({
  onReady: function (res) {
    this.audioContext = ma.createAudioContext('myAudio')
    this.audioContext.setSrc('https://assets.example.com/media')
  },
  onUnload: function () {
    this.audioContext.pause()
  },
  data: {
    src: '',
    poster: 'https://assets.example.com/media',
    name: 'NAMANANA',
    author: '张艺兴',
    loop: false,
    controls: true,
    time: 30
  },
  playAudio: function () {
    this.audioContext.play()
  },
  pauseAudio: function () {
    this.audioContext.pause()
  },
  seekAudio: function () {
    this.audioContext.seek(this.data.time)
  },
  binderror: function (e) {
    console.log('audio error:' + e.detail.errMsg)
  },
  bindplay: function () {
    console.log('audio is played')
  },
  bindpause: function () {
    console.log('audio is paused')
  },
  bindtimeupdate: function (e) {
    this.duration = e.detail.duration
    console.log('audio currentTime:' + e.detail.currentTime)
  },
  bindended: function () {
    console.log('audio is ended')
  },
  binderror: function (e) {
    console.log('audio error:' + e.detail.errMsg)
  }
})
