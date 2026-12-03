var types = ['default', 'primary', 'warn'];
var pageObject = {
  data: {
    defaultSize: 'default',
    primarySize: 'default',
    warnSize: 'default',
    disabled: false,
    plain: false,
    loading: false
  },
  pageScrollToBottom: function (e) {
    ma.pageScrollTo({
      scrollTop: 1000,
      duration: 300,
      success: (res) => {
        console.log(res);
        ma.showModal({
          title: 'success',
          content: 'success'
        });
        console.log('success');
      },
      fail: (res) => {
        console.log(res);
        console.log('fail');
      },
      complete: (res) => {
        console.log(res);
        console.log('complete');
      }
    });
  },
  pageScrollToTop: function (e) {
    ma.pageScrollTo({
      scrollTop: 0,
      duration: 3000,
      success: (res) => {
        console.log(res);
        ma.showModal({
          title: 'success',
          content: 'success'
        });
        console.log('success');
      },
      fail: (res) => {
        console.log(res);
        console.log('fail');
      },
      complete: (res) => {
        console.log(res);
        console.log('complete');
      }
    });
  }
};
Page(pageObject);
