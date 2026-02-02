'use strict';

export function generateUpdateList(dataList,i,frag){
  var li = document.createElement('li');
  var anchor = document.createElement('a');
  var spanDate = document.createElement('span');
  spanDate.classList.add('date');
  var spanTitle = document.createElement('span');
  spanTitle.classList.add('title');
  anchor.href = dataList[i].link;
  var date = document.createTextNode(dataList[i].date);
  spanDate.appendChild(date);
  anchor.appendChild(spanDate);
  var title = document.createTextNode(dataList[i].title);
  spanTitle.appendChild(title);
  anchor.appendChild(spanTitle);
  li.appendChild(anchor);
  frag.appendChild(li);
}