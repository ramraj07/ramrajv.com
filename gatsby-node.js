const path = require('path');

// Declare optional frontmatter fields so queries can filter on them even when
// no post sets them yet. Set `archived: true` in a post's frontmatter to hide
// it from the home page and /blog; it still shows on /archive.
exports.createSchemaCustomization = ({ actions }) => {
  actions.createTypes(`
    type MarkdownRemarkFrontmatter {
      archived: Boolean
    }
  `);
};

exports.createPages = ({ actions, graphql }) => {
  const { createPage } = actions;

  const postTemplate = path.resolve('src/templates/post.js');

  return graphql(`
    {
      allMarkdownRemark {
        edges {
          node {
            html
            id
            frontmatter {
              path
              title
            }
          }
        }
      }
    }
  `).then((res) => {
    if (res.errors) {
      return Promise.reject(res.errors);
    }

    res.data.allMarkdownRemark.edges.forEach(({ node }) => {
      createPage({
        path: node.frontmatter.path,
        component: postTemplate,
        context: {
          postPath: node.frontmatter.path,
        },
      });
    });
  });
};
