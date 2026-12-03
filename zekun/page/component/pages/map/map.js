let mapContext;

const includePoints = [
  {
    id: 0,
    title: '标记0号',
    latitude: 31.9751427,
    longitude: 118.7672672
  },
  {
    id: 1,
    title: '标记1号',
    latitude: 31.9782417,
    longitude: 118.7661415
  },
  {
    id: 2,
    title: '标记2号',
    latitude: 31.97934,
    longitude: 118.7673113
  }
];

Page({
  data: {
    mapProps: {
      // 上海东方明珠的经纬度
      showLocation: true,
      markers: includePoints,
      includePoints: includePoints,
      circles: [
        {
          latitude: 31.9782417,
          longitude: 118.7661415,
          radius: 30,
          color: '#9327ff'
        }
      ],
      polyline: [
        {
          points: [
            {
              latitude: 31.9751427,
              longitude: 118.7672672
            },
            {
              latitude: 31.9782417,
              longitude: 118.7661415
            }
          ],
          color: '#05290f'
        }
      ]
    },
    mapPropsInputs: [
      {
        prop: 'latitude', // 属性名
        label: '中心经度', // 输入框标签提示
        type: 'number', // 输入框类型
        placeholder: '默认值为 39.92'
      },
      {
        prop: 'longitude', // 属性名
        label: '中心纬度', // 输入框标签提示
        type: 'number', // 输入框类型
        placeholder: '默认值为 	116.46'
      },
      {
        prop: 'scale', // 属性名
        label: '缩放级别', // 输入框标签提示
        type: 'number', // 输入框类型
        placeholder: '默认值为 16'
      }
    ],
    maxMarkerId: 0,
    defaultLat: 39.92,
    defaultLng: 116.46
  },
  onReady() {
    mapContext = ma.createMapContext('myMap');
  },
  // 地图事件
  markerTap(e) {
    console.log({ markerTap: e });
    ma.showModal({
      content: `markerTap：${JSON.stringify(e.detail)}`
    });
  },
  mapTap(e) {
    console.log({ mapTap: e });
    ma.showModal({
      content: `mapTap：${JSON.stringify(e.detail)}`
    });
  },
  addMarkers() {
    const { maxMarkerId, defaultLat, defaultLng } = this.data;
    const step = 0.001;

    let newMarkers = [
      {
        id: maxMarkerId,
        title: `marker${maxMarkerId}`,
        latitude: defaultLat + maxMarkerId * step,
        longitude: defaultLng + maxMarkerId * step
      }
    ];
    const markers = [...this.data.mapProps.markers, ...newMarkers];

    this.setData({
      maxMarkerId: maxMarkerId + 1,
      mapProps: {
        ...this.data.mapProps,
        markers
      }
    });
    mapContext.addMarkers({
      markers: newMarkers,
      success(res) {
        ma.showModal({
          content: res.errMsg
        });
      },
      fail(res) {
        ma.showModal({
          content: res.errMsg
        });
      }
    });
  },
  removeMarkers() {
    const maxMarkerId = this.data.maxMarkerId - 1;
    if (maxMarkerId < 0) {
      return;
    }
    this.setData({
      maxMarkerId
    });
    mapContext.removeMarkers({
      markerIds: [maxMarkerId],
      success(res) {
        ma.showModal({
          content: res.errMsg
        });
      },
      fail(err) {
        ma.showModal({
          content: err.errMsg
        });
      }
    });
  },
  moveToLocation() {
    mapContext.moveToLocation({
      success(res) {
        ma.showModal({
          content: res.errMsg
        });
      },
      fail(res) {
        ma.showModal({
          content: res.errMsg
        });
      }
    });
  },
  // 演示辅助方法
  _bindCommonInput(event) {
    const { targetObj, targetProp, inputConfig } = event.currentTarget.dataset;
    const { value } = event.detail;
    const { type = 'text' } = inputConfig;
    // 根据输入框组件的类型声明转换值类型
    const transformedValue = this._getTransformedValue(value, type);
    // 更新目标对象的数据
    this.setData({
      [targetObj]: {
        ...this.data[targetObj],
        [targetProp]: transformedValue
      }
    });
  },
  _getTransformedValue(value, type) {
    // 空字符串视为undefined
    if (value === '') {
      return undefined;
    }
    return value;
  }
});
