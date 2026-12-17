import React from 'react';
import PropTypes from 'prop-types';
import { graphql } from 'gatsby';
import PostIndex from '../components/PostIndex';

import 'normalize.css';
import '../css/index.css';

// Lists every post that is not archived. Archived posts are on /archive.
const blog = ({ data: { allMarkdownRemark: { edges } } }) => (
  <PostIndex
    edges={edges}
    title="Blog Posts"
    heading="Write-Ups"
    blurb="Collection of blog-posts and essays"
    description="Blog index for ramrajv.com"
    path="/blog"
  />
);

export const pageQuery = graphql`
  query postsQuery {
    allMarkdownRemark(
      sort: { order: DESC, fields: [frontmatter___date] }
      filter: { frontmatter: { archived: { ne: true } } }
      limit: 1000
    ) {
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

blog.propTypes = {
  data: PropTypes.objectOf(PropTypes.object).isRequired,
};

export default blog;
