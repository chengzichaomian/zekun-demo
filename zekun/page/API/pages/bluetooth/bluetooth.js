/**
 * 基本测试流程：表单录入api数据 -> 点击按钮调用api -> 执行状态、执行结果在界面上作为文本呈现
 *
 * 0. yourTargetApiName 为占位符，实际使用时请自行修改（需同步修改js、maml文件中的相同变量名）
 * 1. data中的bleConnectionDataInputs字段用于配置api的数据表单，输入的数据会保存在bleConnectionData中，并在调用api时传入
 * 2. 点击界面上的按钮，触发对应的api调用事件，如 yourTargetApiName， 执行成功后会更新执行结果到界面
 */

Page({
  mixins: [require('../../../mixins/util'), require('../../../mixins/api-proxy'), require('../../../mixins/form')],
  data: {
    // 需要代理的目标
    targetApiNames: [
      'openBluetoothAdapter',
      'closeBluetoothAdapter',
      'startBluetoothDevicesDiscovery',
      'stopBluetoothDevicesDiscovery',
      'createBLEConnection',
      'closeBLEConnection',
      'getBLEDeviceServices',
      'getBLEDeviceCharacteristics',
      'writeBLECharacteristicValue'
    ],
    // 用来展示api的执行结果
    apiTimeStamp: new Date().toLocaleDateString(),

    foundDeviceResult: '', // 监听回调的结果
    apiResult: '',
    dataStr: '', // 关键data数据

    // 连接蓝牙相关的数据项
    connected: false,
    bleConnectionData: {
      deviceId: undefined,
      serviceId: undefined,
      characteristicId: undefined,
      timeout: undefined
    },
    bleConnectionDataInputs: [
      {
        prop: 'timeout', // 属性名
        label: 'timeout', // 输入框标签提示
        type: 'number', // 输入框类型
        placeholder: '连接超时时间（可选）'
      }
    ],

    // 下拉列表相关的暂存数据
    bleDeviceIds: [], // 搜索到的设备id列表
    bleDevices: [],
    bleServices: [], // 蓝牙服务列表
    bleCharacteristics: [], // 蓝牙服务列表
    // 下拉框的索引字段
    deviceIndex: undefined,
    serviceIndex: undefined,
    characteristicIndex: undefined,
    writeTypeIndex: undefined,
    filterServiceIndex: undefined,

    // 蓝牙读写相关的数据项
    writeBleCharsData: {
      downloadUrl: '',
      sourceString: '',
      writeType: undefined
    },
    writeBleCharsDataInputs: [
      {
        prop: 'timeout', // 属性名
        label: 'timeout', // 输入框标签提示
        type: 'number', // 输入框类型
        placeholder: '连接超时时间（可选）'
      }
    ],
    writeTypes: ['write', 'writeNoResponse', 'Maacle', 'Whaaat', 123, true],
    // 蓝牙读写的二进制文件源
    downloadUrlIndex: undefined,
    // 已连接的设备信息
    connectedDeviceData: {},
    filterDiscover: 'false', // 过滤搜索
    sourceType: 'String', // 读写数据源类型
    sourceString: '', // 文本类型的数据源字符串
    downloadUrls: [
      'https://assets.example.com/media',
      'https://assets.example.com/media',
      'https://assets.example.com/media',
      'https://assets.example.com/media'
    ],
    discoverDevicesData: {
      services: undefined
    }
  },
  openBluetoothAdapter() {
    ma.openBluetoothAdapter({});
  },
  closeBluetoothAdapter() {
    ma.closeBluetoothAdapter({});
  },
  // 开始搜索蓝牙设备
  startBluetoothDevicesDiscovery() {
    const { filterDiscover, discoverDevicesData } = this.data;
    // 仅在设置过滤，且有过滤数据时，传递services参数
    const services =
      filterDiscover === 'true' && discoverDevicesData.services ? [discoverDevicesData.services] : undefined;
    ma.startBluetoothDevicesDiscovery({
      services
    });
  },
  // 停止搜索蓝牙设备
  stopBluetoothDevicesDiscovery() {
    ma.stopBluetoothDevicesDiscovery({});
  },
  // 添加监听：搜索到新设备
  onBluetoothDeviceFound() {
    ma.onBluetoothDeviceFound((result) => {
      // 监听触发时，更新 foundDeviceResult
      console.log('onBluetoothDeviceFound', result);
      this.setData({
        lastBleDeviceFoundTime: this.formatStringDate()
      })
      this.updateApiResult({
        apiName: 'onBluetoothDeviceFound',
        result
      });

      // 根据设备名过滤数据
      result.devices = result.devices.filter((device) => device.name || device.localName);
      // 新增设备如无名字，则不做后续处理
      if (!result.devices.length) {
        return;
      }

      // 根据deviceId去重合并
      const newDevices = result.devices.filter((device) => !this.data.bleDeviceIds.includes(device.deviceId));
      const bleDevices = this.data.bleDevices.concat(newDevices);
      const newDeviceIds = bleDevices.map((item) => item.deviceId);

      this.setData({
        bleDevices,
        bleDeviceIds: newDeviceIds
      });
    });
  },
  // 移除监听：搜索到新设备
  offBluetoothDeviceFound() {
    ma.offBluetoothDeviceFound();
    this.setData({ foundDeviceResult: '' }); // 清空文本
  },
  // 连接蓝牙设备
  createBLEConnection() {
    const { deviceId, timeout } = this.data.bleConnectionData; // api参数
    ma.createBLEConnection({
      deviceId,
      timeout,
      success() {
        this.setData({
          connectedDeviceData: {
            deviceId,
            timeout
          },
          connected: true
        });
      }
    });
  },
  // 断开蓝牙设备
  closeBLEConnection() {
    const { connectedDeviceData } = this.data; // api参数
    const { deviceId } = this.data.bleConnectionData;
    ma.closeBLEConnection({
      deviceId,
      success() {
        // 断开的是已连接设备时，切换状态
        console.log('已断开连接中的设备: ', connectedDeviceData);
        this.setData({
          connected: false
        });
      }
    });
  },
  // 获取所有蓝牙服务
  getBLEDeviceServices() {
    const { deviceId } = this.data.bleConnectionData;
    ma.getBLEDeviceServices({
      deviceId,
      success(res) {
        this.setData({
          bleServices: res.services.map((service) => service.uuid)
        });
      }
    });
  },
  // 获取蓝牙特征参数
  getBLEDeviceCharacteristics() {
    const { deviceId, serviceId } = this.data.bleConnectionData;
    ma.getBLEDeviceCharacteristics({
      deviceId,
      serviceId,
      success(res) {
        if (res.characteristics?.length) {
          this.setData({
            bleCharacteristics: res.characteristics.map((characteristic) => characteristic.uuid)
          });
        }
      }
    });
  },
  // 写入数据到蓝牙设备
  async writeBLECharacteristicValue() {
    const value = await this.getBLEWritingDataValue();
    const { deviceId, serviceId, characteristicId, writeType } = this.data.bleConnectionData;

    ma.writeBLECharacteristicValue({
      deviceId,
      serviceId,
      characteristicId,
      value,
      writeType,
      success(res) {
        if (res.characteristics?.length) {
          this.setData({
            bleCharacteristics: res.characteristics.map((characteristic) => characteristic.uuid)
          });
        }
      }
    });
  },


  /* 非API核心逻辑 */
  selectBleId(event) {
    const { deviceId, name } = event.currentTarget.dataset;
    this.setData({
      bleConnectionData: {
        ...this.data.bleConnectionData,
        deviceId,
        name
      }
    });
    ma.showToast({
      title: `已选择： ${deviceId}`,
      icon: 'success'
    });
  },
  async getBLEWritingDataValue() {
    const { writeBleCharsData, sourceType, sourceString } = this.data; // api参数
    let { value, downloadUrl } = writeBleCharsData;
    // 处理数据源
    if (sourceType === 'String') {
      value = new TextEncoder().encode(sourceString).buffer;
    } else {
      if (!downloadUrl) {
        console.error('未选择下载链接');
        return;
      }
      console.log('正在下载', downloadUrl);
      let response = await fetch(downloadUrl); // 获取在线文件
      let blob = await response.blob();
      const data = await blob.arrayBuffer(); // 二进制数据
      value = data;
      console.log('二进制数据大小', data.byteLength);
    }
    return value;
  },
  // 基本操作
  logData() {
    const props = [
      'sourceString',
      'bleDeviceIds',
      'bleDevices',
      'bleServices',
      'bleCharacteristics',
      'bleConnectionData',
      'writeBleCharsData',
      'discoverDevicesData'
    ];
    const data = this.pickObjProps(this.data, props);
    console.log('data', data);
    this.setData({
      dataStr: this.obj2str(data)
    });
  },
  // 清空设备、服务、列表
  clearDeviceIds() {
    this.setData({ bleDeviceIds: [], bleDevices: [], deviceIndex: -1 });
  },
  clearServices() {
    this.setData({ bleServices: [], serviceIndex: -1 });
  },
  clearCharacteristics() {
    this.setData({ bleCharacteristics: [], characteristicIndex: -1 });
  },

  // 表单处理
  _bindPickerCancel: function (event) {
    // 取消时清空数据
    const { valueIndex, targetObj, targetProp } = event.currentTarget.dataset;
    console.log({targetObj, targetProp})
    this.setData({
      [targetObj]: {
        ...this.data[targetObj],
        [targetProp]: undefined
      },
      [valueIndex]: -1
    });
  },
  updateApiResult({ apiName, status: apiStatus, result }) {
    this.setData({
      apiResult: this.obj2str({
        apiName,
        apiStatus,
        result
      })
    });
  }
});
