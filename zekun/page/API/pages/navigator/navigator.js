function showSuccess(title, duration) {
  ma.showToast({
    title,
    icon: 'success',
    duration
  });
}

function Modal(title) {
  ma.showModal({
    title,
    // content: 'editable为true',
    cancelText: '取消',
    cancelColor: '#000000',
    confirmText: '确认'
  });
}

Page({
  navigateTo: function () {
    const eventChannel = this.getOpenerEventChannel();
    let func = function () {
      console.log(111);
      // Modal('111');
    };

    eventChannel.on('test', func);
    eventChannel.on('test', function () {
      console.log(222);
      // Modal('222');
    });
    eventChannel.once('test', function () {
      console.log(333);
      // Modal('333');
    });
    eventChannel.emit('test', {});
    eventChannel.emit('test', {});
    eventChannel.off('test', func);
    eventChannel.emit('test', {});
    eventChannel.on('test', function () {
      console.log(444);
      // Modal('444');
    });
    eventChannel.off('test');
    eventChannel.emit('test', {});
    console.log('已取消全部监听');
    // Modal('已取消全部页面内监听');
    // eventChannel.on('test', function () {
    //   console.log(555);
    //   Modal('555');
    // });
    // eventChannel.emit('test', {});
    const data = {
      test: 'hello  world'
    };
    ma.navigateTo({
      url: `./navigate?data=${JSON.stringify(data)}`,
      events: {
        someEvent: function (a) {
          // Modal(a);
          console.log({ data: 'test' });
        }
      },
      success: (res) => {
        // 通过eventChannel向被打开页面传送数据
        const eventChannel = res.eventChannel;
        eventChannel.emit('someEvent');
        // console.log('触发someEvent');
        // Modal('触发someEvent');
        eventChannel.off('someEvent');
        eventChannel.emit('someEvent');
        // console.log('取消监听');
        // Modal('取消监听');
        eventChannel.once('someEvent', func);
        // console.log('监听一次');
        // Modal('监听一次');
        eventChannel.emit('someEvent');
        // console.log('触发一次');
        // Modal('触发一次');
        eventChannel.emit('someEvent');
        // console.log('触发两次');
        // Modal('触发两次');
        eventChannel.on('someEvent1', function () {
          console.log('当前页面监听');
          // Modal('当前页面监听');
        });
        eventChannel.on('someEvent2', function () {
          console.log('Son');
          Modal('Son');
        });
      },
      fail() {
        console.log('fail');
        // Modal('失败了');
      },
      complete() {
        console.log('complete');
        // Modal('完成回调');
      }
    });
  },
  navigateBack: function () {
    ma.navigateBack({
      success() {
        console.log('success');
      },
      fail() {
        console.log('fail');
        // Modal('失败了');
      },
      complete() {
        console.log('complete');
        // Modal('完成回调');
      }
    });
  },
  redirectTo: function () {
    ma.redirectTo({ url: './redirect' });
  },
  switchTab: function () {
    ma.switchTab({ url: '../../../tabbar/api/index' });
  },
  reLaunch: function () {
    ma.reLaunch({ url: './redirect' });
  }
});
