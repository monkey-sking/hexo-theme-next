/* global hexo */

'use strict';

const { stripHTML } = require('hexo-util');

hexo.extend.filter.register('after_post_render', data => {
  if (typeof data.description === 'string' && data.description.trim()) return data;

  const text = stripHTML(data.content || '').replace(/\s+/g, ' ').trim();
  if (!text) return data;

  let description = text.slice(0, 150);
  const end = Math.max(
    description.lastIndexOf('。'),
    description.lastIndexOf('！'),
    description.lastIndexOf('？'),
    description.lastIndexOf('；')
  );

  description = end > 60 ? description.slice(0, end + 1) : `${description}…`;
  data.description = description;
  return data;
}, 99);
