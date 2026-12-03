Page({
  data: {
    html: `
    <div class="div_class1" style="line-height: 60px; color: #0043ffc2;font-weight: 600;">Hello,this&nbsp;is Zekun!
      <img src="../../../../image/icon_foot.png"
       style="width: 100%;">
    </div>`,
    nodes: [{
      name: 'div',
      attrs: {
        class: 'div_class2',
        style: 'line-height: 60px; color: #0043ffc2;font-weight: 600;'
      },
      children: [{
        type: 'text',
        text: 'Hello,this&nbsp;is Zekun'
      },{
        type:'node',
        name:'img',
        attrs:{
          src:'../../../../image/icon_foot.png',
          style:"width: 100%;"
        }
      }]
    }],
    html2:`
      <table class="table1" style="width: 100%;">
        <colgroup>
          <col span="2" style="background-color: #0043ffc2">
          <col style="background-color:#00d5ffc2">
        </colgroup>
        <tr style="text-align: center">
          <th>NAME</th>
          <th>AGE</th>
          <th>SEX</th>
        </tr>
        <tr style="text-align: center">
          <td>XIAOMING</td>
          <td>18</td>
          <td>MALE</td>
        </tr>
        <tr style="text-align: center">
          <td>XIAOHONG</td>
          <td>21</td>
          <td>FEMALE</td>
      </tr>
    </table>
    `,
    nodes2: [{
      name: 'table',
      attrs: {
        class: 'table2',
        style:"width: 100%;"
      },
      children: [{
        type: 'node',
        name:'colgroup',
        children:[{
          type:'node',
          name:'col',
          attrs:{
            span:'2',
            style:"background-color: #0043ffc2"
          }
        },{
          type:'node',
          name:'col',
          attrs:{
            style:"background-color:#00d5ffc2"
          }
        }]
      },{
        type: 'node',
        name:'tr',
        attrs:{
          style:"text-align: center"
        },
        children:[{
          type:'node',
          name:'th',
          children:[{
            type:'text',
            text:'NAME'
          }]
        },{
          type:'node',
          name:'th',
          children:[{
            type:'text',
            text:'AGE'
          }]
        },{
          type:'node',
          name:'th',
          children:[{
            type:'text',
            text:'SEX'
          }]
        }]
      },{
        type: 'node',
        name:'tr',
        attrs:{
          style:"text-align: center"
        },
        children:[{
          type:'node',
          name:'td',
          children:[{
            type:'text',
            text:'XIAOMING'
          }]
        },{
          type:'node',
          name:'td',
          children:[{
            type:'text',
            text:'18'
          }]
        },{
          type:'node',
          name:'td',
          children:[{
            type:'text',
            text:'MALE'
          }]
        }]
      },{
        type: 'node',
        name:'tr',
        attrs:{
          style:"text-align: center"
        },
        children:[{
          type:'node',
          name:'td',
          children:[{
            type:'text',
            text:'XIAOHONG'
          }]
        },{
          type:'node',
          name:'td',
          children:[{
            type:'text',
            text:'21'
          }]
        },{
          type:'node',
          name:'td',
          children:[{
            type:'text',
            text:'FEMALE'
          }]
        }]
      }]
    }]
  }
})