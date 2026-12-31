import React from 'react';
import PropTypes from 'prop-types';
import { graphql } from 'gatsby';
import PostIndex from '../components/PostIndex';

import 'normalize.css';
import '../css/index.css';

// Lists every post, archived ones included.
const archive = ({ data: { allMarkdownRemark: { edges } } }) => (
  <PostIndex
    edges={edges}
    title="Archive"
    heading="Archive"
    blurb="Every essay and blog post, including archived ones"
    description="Archive of all posts on ramrajv.com"
    path="/archive"
  />
);

export const pageQuery = graphql`
  query archiveQuery {
    allMarkdownRemark(sort: { order: DESC, fields: [frontmatter___date] }, limit: 1000) {
      edges {
        node {
          id
          frontmatter {
            title
            excerpt
            date(formatString: "MMM Do, YYYY")
            path
            tag
            tag_color
            archived
          }
        }
      }
    }
  }
`;

archive.propTypes = {
  data: PropTypes.objectOf(PropTypes.object).isRequired,
};

export default archive;
