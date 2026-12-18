import React, { useRef, useEffect } from 'react';
import PropTypes from 'prop-types';
import HeadTag from './HeadTag';
import * as CSS from '../css/blog.module.css';
import FancyLink from './FancyLink';
import ContentBlock from './ContentBlock';
import ContactSection from '../sections/ContactSection';

// Shared layout for the post listing pages (/blog and /archive).
function PostIndex({
  edges, title, heading, blurb, description, path,
}) {
  const stickyRef = useRef();
  const fakeStickyRef = useRef();

  const handleScroll = () => {
    const { current: sticky } = stickyRef;
    const { current: fakeSticky } = fakeStickyRef;
    if (sticky.classList.contains(CSS.stickyHeader)) {
      // If it contains it, we're looking to remove it.
      // Remove it if our scroll hits the top of where it should be.
      if (window.pageYOffset < fakeSticky.offsetTop) {
        sticky.classList.remove(CSS.stickyHeader);
        fakeSticky.style.display = 'none';
      } // Else do nothing.
    } else if (window.pageYOffset > sticky.offsetTop) {
      // If it does not contain it, we're looking to add it.
      // Add it if our scroll hits the top of where it is.
      sticky.classList.add(CSS.stickyHeader);
      fakeSticky.style.display = 'block';
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, false);
    return (() => window.removeEventListener('scroll', handleScroll, false));
  }, []);

  return (
    <section className={CSS.blog}>
      <HeadTag title={title} description={description} path={path} />
      <header className={CSS.blogHeader}>
        <div className={CSS.topHeader}>
          <div className={CSS.nameContainer}>
            <FancyLink to="/" internal animated>
              Ramraj Velmurugan
            </FancyLink>
          </div>
        </div>
        <div
          className={CSS.bottomHeader}
          style={{ display: 'none', visibility: 'hidden' }}
          ref={fakeStickyRef}
        >
          <h2 className={CSS.postTitle}>{heading}</h2>
          <span className={CSS.postCount}>n posts</span>
        </div>
        <div className={CSS.bottomHeader} ref={stickyRef}>
          <h2 className={CSS.postTitle}>{heading}</h2>
          <p className={CSS.postCount}>{`${edges.length || 0} posts`}</p>
        </div>
      </header>
      <div className={CSS.content}>
        <p className={CSS.indexBlurb}>{blurb}</p>
        <div className={CSS.postsArea}>
          {edges.map(({ node }) => <ContentBlock type="blog" node={node} key={node.frontmatter.title} />)}
        </div>
        <ContactSection />
      </div>
    </section>
  );
}

PostIndex.propTypes = {
  edges: PropTypes.arrayOf(PropTypes.object).isRequired,
  title: PropTypes.string.isRequired,
  heading: PropTypes.string.isRequired,
  blurb: PropTypes.node.isRequired,
  description: PropTypes.string.isRequired,
  path: PropTypes.string.isRequired,
};

export default PostIndex;
