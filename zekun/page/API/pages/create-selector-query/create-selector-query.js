Page({
  data: {
    info: '',
    isCustom: false,
  },
  showModal(title, msg) {
    ma.showModal({
      title,
      content: JSON.stringify(msg),
      showCancel: false,
      editable: true,
    });
  },
  // 增加多实例场景
  getFields: function () {
    const query1 = ma.createSelectorQuery();
    query1
      .select('#the-id')
      .fields(
        {
          id: true,
          dataset: true,
          rect: true,
          size: true,
          scrollOffset: true,
          properties: ['scrollX', 'scrollY'],
        },
        (res) => {
          console.log('1');
          console.log(res);
          // this.showModal('button 1', res);
          // res.dataset    // 节点的dataset
          // res.width      // 节点的宽度
          // res.height     // 节点的高度
          // res.scrollLeft // 节点的水平滚动位置
          // res.scrollTop  // 节点的竖直滚动位置
          // res.scrollX    // 节点 scroll-x 属性的当前值
          // res.scrollY    // 节点 scroll-x 属性的当前值
          const metrics = [];
          for (const key in res) {
            if (key !== 'id' && key !== 'dataset') {
              const val = res[key];
              metrics.push({ key, val });
            }
          }
          this.setData({
            info: metrics,
          });
        }
      )
      .exec();

    const query2 = ma.createSelectorQuery();
    query2
      .select('#the-id2')
      .fields(
        {
          id: true,
          dataset: true,
          rect: true,
          size: true,
          scrollOffset: true,
          properties: ['type'],
        },
        (res) => {
          console.log('2');
          console.log(res);
          this.showModal('button 2', res);
        }
      )
      .exec();

    // query2.exec((res) => {
    //   console.log('2');
    //   console.log(res);
    // });
    // query1.exec((res) => {
    //   console.log('1');
    //   console.log(res);
    // });
  },
  // 测试SelectorQuery的selectAll
  selectAll() {
    this.setData({
      isCustom: true,
    });
    const query = ma.createSelectorQuery();
    query
      .selectAll('#the-id')
      .boundingClientRect((res) => {
        // res应为数组
        console.log('selectAll', res);
        this.showModal('selectAll', res);
      })
      .exec();
  },
  // 测试SelectorQuery的in和NodesRef的scrollOffset
  testIn() {
    this.setData({
      isCustom: true,
    });
    ma.createSelectorQuery()
      .in('customComponent')
      .select('#the-id')
      .scrollOffset((res) => {
        console.log('in and scrollOffset', res);
        this.showModal('in and scrollOffset', res);
      })
      .exec();
  },
  // 测试并行执行
  paraExe() {
    const query = ma.createSelectorQuery();
    query.select('#the-id').boundingClientRect();
    query.selectAll('#the-id').fields({ rect: true, size: true });
    query.select('#the-id').scrollOffset();
    query.selectViewport().scrollOffset();
    query.exec((res) => {
      // res为数组，依次为执行请求结果
      console.log('并行执行', res);
      this.showModal('并行执行', res);
    });
  },
});
