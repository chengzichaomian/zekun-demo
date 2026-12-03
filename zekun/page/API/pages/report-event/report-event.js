Page({
  data: {
    // 监控ID，在[小程序管理后台]新建数据指标后获得
    eventId: '默认事件',
    eventData: {
      'miniAppStartFrom': 'aaa',
      'buyFrom': '搜索商品',
      '用户住址': '天安门',
      'buyPaperAmount': 10,
      'buyToiletCleanerAmount': 10.854561599
      }
  },
  reportEvent() {
    const { eventId, eventData } = this.data;
    ma.reportEvent({ 
      eventId,   
      eventData
  });
}
})
