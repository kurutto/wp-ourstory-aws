'use strict';
export function generateModuleList(dataList,i,frag){
  var li = document.createElement('li');
  var anchor = document.createElement('a');
  anchor.href = dataList[i].link;
  var text = document.createTextNode(dataList[i].title + '（' + dataList[i].date + '）');
  anchor.appendChild(text);
  li.appendChild(anchor);
  frag.appendChild(li);
}