function showSuccess(title, duration) {
  ma.showToast({
    title,
    icon: 'success',
    duration,
  });
}
function Modal(title, content) {
  ma.showModal({
    title,
    content,
    cancelText: '取消',
    cancelColor: '#000000',
    confirmText: '确认',
  });
}

Page({
  onLoad(option) {
    console.log('navigateTo 参数为obj', option.data);
    Modal('参数为obj', option.data);
  },

  eventChannel: function () {
    //通过内置getOpenerEventChannel()  方法  获取eventChannel,navigateTo的success回调中也包含一个Eventchannel对象这两个Eventchannel对象间可以使用emit和on方法相互发送、监听事件
    const eventChannel = this.getOpenerEventChannel();
    eventChannel.emit('someEvent1', { data: 'test' });
    eventChannel.emit('someEvent2', {});
    eventChannel.off('someEvent2');
    console.log('123');
    eventChannel.emit('someEvent2', {});
    eventChannel.on('test1', function () {
      console.log(666);
      Modal('666');
    });
    eventChannel.emit('test1');
  },
});
