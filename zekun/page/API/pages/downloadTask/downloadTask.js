Page({
  data: {
    items: [
      { value: 'url1', name: '下载地址1', url: 'https://assets.example.com/media/test20.txt', status: 0, listening: 0, result: '', downloadTask: null, progressInfo: {} },
      { value: 'url2', name: '下载地址2', url: 'https://assets.example.com/media/test50.txt', status: 0, listening: 0, result: '', downloadTask: null, progressInfo: {} },
      { value: 'url3', name: '下载地址3', url: 'https://assets.example.com/media/test100.txt', status: 0, listening: 0, result: '', downloadTask: null, progressInfo: {} },
      { value: 'url4', name: '下载地址4', url: 'https://assets.example.com/media/test150.txt', status: 0, listening: 0, result: '', downloadTask: null, progressInfo: {} },
      { value: 'url5', name: '下载地址5', url: 'https://assets.example.com/media/test200.txt', status: 0, listening: 0, result: '', downloadTask: null, progressInfo: {} },
    ],
    extraProgress:'0',
    extraProgressSec:'0',
    extraProgressThird:'0',
  },

  changeUrl(e) {
    const urlValue = e.currentTarget.dataset.urlvalue;
    const item = this.data.items.find(item => item.value === urlValue);
    item.url = e.detail.value
  },

  startDownload(e) {
    const urlValue = e.currentTarget.dataset.urlvalue;
    let item = this.data.items.find(item => item.value === urlValue);
    item.result = '';
    item.status = 1;
    item.downloadTask = ma.downloadFile({
      url: item.url,
      timeout: 5000,
      success: (res) => {
        console.log(res)
      },
      fail: (err) => {
        console.log(err)
      },
      complete: (res) => {
        item = this.data.items.find(item => item.value === urlValue);
        item.status = 0;
        item.listening = 0;
        delete item.listener;
        item.result = JSON.stringify(res);
        this.setData({
          items: this.data.items
        })
      }
    });
    this.setData({
      items: this.data.items
    });
  },

  abortDownload(e) {
    const urlValue = e.currentTarget.dataset.urlvalue;
    const item = this.data.items.find(item => item.value === urlValue);
    if (item.downloadTask) {
      item.downloadTask.abort();
    }
  },

  addProgressListener(e) {
    const urlValue = e.currentTarget.dataset.urlvalue;
    let item = this.data.items.find(item => item.value === urlValue);
    if (item.downloadTask) {
      const listener = res => {
        res.totalBytesWritten = (res.totalBytesWritten / 1024 / 1024).toFixed(2);
        res.totalBytesExpectedToWrite = (res.totalBytesExpectedToWrite / 1024 / 1024).toFixed(2);
        item = this.data.items.find(item => item.value === urlValue);
        item.progressInfo = { ...res };
        this.setData({
          items: this.data.items
        })
      }
      item.listener = listener;
      item.downloadTask.onProgressUpdate(item.listener);
      item.listening = 1;
      this.setData({
        items: this.data.items
      });
    }
  },
  addExtraProgressListener(e) {
    const urlValue = e.currentTarget.dataset.urlvalue;
    let item = this.data.items.find(item => item.value === urlValue);
    if (item.downloadTask) {
      const listener = res => {
        console.log(`额外监听1:`,res.progress);
        this.setData({
          extraProgress:res.progress
        })
      }
      const listenerSecond = res => {
        console.log(`额外监听2:`,res.progress);
        this.setData({
          extraProgressSec:res.progress
        })
      }
      const listenerThird= res => {
        console.log(`额外监听3:`,res.progress);
        this.setData({
          extraProgressThird:res.progress
        })
      }
      item.downloadTask.onProgressUpdate(listener);
      item.downloadTask.onProgressUpdate(listenerSecond);
      item.downloadTask.onProgressUpdate(listenerThird);
      this.setData({
        items: this.data.items
      });
    }
  },

  removeProgressListener(e) {
    const urlValue = e.currentTarget.dataset.urlvalue;
    const item = this.data.items.find(item => item.value === urlValue);
    if (item.listener) {
      item.downloadTask.offProgressUpdate(item.listener);
      delete item.listener;
      item.listening = 0;
      this.setData({
        items: this.data.items
      });
    }
  }
})
