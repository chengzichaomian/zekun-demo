Page({
  data: {
    order:[
      {index:'demo1',class:'demo-text-1',name:'A'},
      {index:'demo2',class:'demo-text-2',name:'B'},
      {index:'demo3',class:'demo-text-3',name:'C'}],
    toView: 'v-demo2',
    scrollTop:50,
    scrollLeft:150,
    bindscrolltoupperCount: 0,
    bindscrolltolowerCount: 0,
    bindscrollCount: 0,
    binddragstartCount: 0,
    binddraggingCount: 0,
    binddragendCount: 0,
    scrollHeight: 0,
    scrollItemHeight:150
  },
  onLoad(){
    this.setData({
      scrollHeight: this.data.order.length * this.data.scrollItemHeight
    });
  },
  upper: function (e) {
    this.setData({
      bindscrolltoupperCount: this.data.bindscrolltoupperCount + 1
    });
    console.log(e.type)
  },
  lower: function (e) {
    this.setData({
      bindscrolltolowerCount: this.data.bindscrolltolowerCount + 1
    });
    console.log(e.type)
  },
  scroll: function (e) {
    this.setData({
      bindscrollCount: this.data.bindscrollCount + 1
    });
    console.log(e.type)
  },
  scrollToTop: function (e) {
    let scrollTop = Number(e.target.dataset.scrollTop);
    if (e.target.dataset.reverse) {
      scrollTop = Number(this.data.scrollHeight) - scrollTop - this.data.scrollItemHeight;
    }
    this.setData({
      scrollTop: scrollTop
    });
  },
  scrollToLeft: function (e) {
    this.setData({
      scrollLeft: 0
    })
  },
  scrollToLeft2: function (e) {
    this.setData({
      scrollLeft:100
    })
  },
  binddragstart:function(e){
    this.setData({
      binddragstartCount: this.data.binddragstartCount + 1
    });
    console.log(e.type)
  },
  binddragging:function(e){
    this.setData({
      binddraggingCount: this.data.binddraggingCount + 1
    });
    console.log(e.type)
  },
  binddragend:function(e){
    this.setData({
      binddragendCount: this.data.binddragendCount + 1
    });
    console.log(e.type)
  },
  moveTo: function (e) {
   this.setData({
      toView: `v-${e.target.dataset.index}`
   })
  }
})
