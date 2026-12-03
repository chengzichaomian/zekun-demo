/**
 * 无上下文依赖的纯工具方法
 */

const utilMixins = {
  obj2str(obj) {
    return JSON.stringify(obj, null, 2);
  },
  // 获取时分秒文本
  formatStringDate(date) {
    let data = date ? new Date(date) : new Date();
    let year = data.getFullYear();
    let month = data.getMonth() + 1;
    let day = data.getDate();
    let hour = data.getHours();
    let minute = data.getMinutes().toString().padStart(2, '0');
    let second = data.getSeconds().toString().padStart(2, '0');
    let milliSecond = data.getMilliseconds().toString().padStart(3, '0');
    return `${year}-${month}-${day} ${hour}:${minute}:${second}.${milliSecond}`;
  },
  pickObjProps(obj, props) {
    return props.reduce((result, prop) => {
      result[prop] = obj[prop];
      return result;
    }, {});
  }
};

module.exports = utilMixins;
