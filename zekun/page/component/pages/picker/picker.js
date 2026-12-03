Page({
  data: {
    array: ['美国', '中国', '巴西', '日本'],
    objectArray: [
      {
        id: 0,
        name: '美国'
      },
      {
        id: 1,
        name: '中国'
      },
      {
        id: 2,
        name: '巴西'
      },
      {
        id: 3,
        name: '日本'
      }
    ],
    index: 0,
    rangeKeyIndex: 2,
    multiArray: [
      ['无脊柱动物', '脊柱动物'],
      ['扁形动物', '线形动物', '环节动物', '软体动物', '节肢动物'],
      ['猪肉绦虫', '吸血虫'],
    ],
    multiIndex: [0, 0, 0],
    multiSelectRes: '无脊柱动物，扁形动物，猪肉绦虫',
    date: '2016-09-01',
    date_month: '2016-09',
    time: '12:01',
    region: ['广东省', '广州市', '海珠区'],
    customItem: '全部'
  },
  bindPickerChange: function (e) {
    console.log('picker发送选择改变，携带值为', e.detail.value)
    this.setData({
      index: e.detail.value
    })
  },
  bindPickerChangeForRangeKey: function (e) {
    console.log('picker发送选择改变，携带值为', e.detail.value)
    this.setData({
      rangeKeyIndex: e.detail.value
    })
  },
  bindMultiPickerChange: function (e) {
    console.log('picker发送选择改变，携带值为', e.detail.value)
    this.setData({
      multiIndex: e.detail.value,
      multiSelectRes: this.data.multiArray.map((item, index) => item[this.data.multiIndex[index]]).join('，'),
    });
  },
  bindMultiPickerColumnChange: function (e) {
    console.log('修改的列为', e.detail.column, '，值为', e.detail.value);
    var data = {
      multiArray: this.data.multiArray,
      multiIndex: this.data.multiIndex
    };
    data.multiIndex[e.detail.column] = e.detail.value;

    const phylumMap = {
      0: ['扁形动物', '线形动物', '环节动物', '软体动物', '节肢动物'],
      1: ['鱼', '两栖动物', '爬行动物'],
    };

    const detailMap = {
      '00': ['猪肉绦虫', '吸血虫'],
      '01': ['蛔虫'],
      '02': ['蚂蚁', '蚂蟥'],
      '03': ['河蚌', '蜗牛', '蛞蝓'],
      '04': ['昆虫', '甲壳动物', '蛛形动物', '多足动物'],
      '10': ['鲫鱼', '带鱼'],
      '11': ['青蛙', '娃娃鱼'],
      '12': ['蜥蜴', '龟', '壁虎']
    };

    switch (e.detail.column) {
      case 0:
        data.multiArray[1] = phylumMap[e.detail.value];
        data.multiArray[2] = detailMap[`${e.detail.value}0`];
        data.multiIndex[1] = 0;
        data.multiIndex[2] = 0;
        break;
      case 1:
        data.multiArray[2] = detailMap[`${data.multiIndex[0]}${e.detail.value}`];
        data.multiIndex[2] = 0;
        break;
    }
    this.setData(data);
  },
  bindDateChange: function (e) {
    console.log('picker发送选择改变，携带值为', e.detail.value)
    this.setData({
      date: e.detail.value
    })
  },
  bindDateMonthChange: function (e) {
    console.log('picker发送选择改变，携带值为', e.detail.value)
    this.setData({
      date_month: e.detail.value
    })
  },
  bindTimeChange: function (e) {
    console.log('picker发送选择改变，携带值为', e.detail.value)
    this.setData({
      time: e.detail.value
    })
  },
  bindRegionChange: function (e) {
    console.log('picker发送选择改变，携带值为', e.detail)
    this.setData({
      region: e.detail.value
    })
  },
  submit: function (e) {
    console.log('form发生了submit事件，携带数据为：', e.detail.value)
  },
  reset: function () {
    console.log('form发生了reset事件')
  },
  bindcancel: function (e) {
    console.log('picker选择取消')
  },
})