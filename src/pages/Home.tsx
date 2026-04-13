import React, { useState, useEffect } from 'react';
import { List, Card, Avatar, Button, Space, Tag, Empty, Spin, message, Row, Col } from 'antd';
import { HeartOutlined, HeartFilled, EyeOutlined, MessageOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import 'dayjs/locale/zh-cn';
import articleService from '../services/articleService';
import { Article } from '../types';
import styles from '../styles/Home.module.css';

dayjs.extend(relativeTime);
dayjs.locale('zh-cn');

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [likedArticles, setLikedArticles] = useState<Set<number>>(new Set());

  // 获取推荐文章
  const fetchArticles = async (pageNum: number = 1) => {
    try {
      setLoading(true);
      const response = await articleService.getRecommendedArticles({
        page: pageNum,
        pageSize: 10,
      });

      if (response.code === 200 || response.code === 0) {
        setArticles(response.data.items);
        setTotal(response.data.total);
      }
    } catch (error) {
      message.error('加载文章失败');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles(page);
  }, [page]);

  // 处理点赞
  const handleLike = async (articleId: number) => {
    try {
      if (likedArticles.has(articleId)) {
        await articleService.unlikeArticle(articleId);
        setLikedArticles((prev) => {
          const newSet = new Set(prev);
          newSet.delete(articleId);
          return newSet;
        });
      } else {
        await articleService.likeArticle(articleId);
        setLikedArticles((prev) => new Set([...prev, articleId]));
      }
    } catch (error) {
      message.error('操作失败');
    }
  };

  return (
    <div className={styles.homeContainer}>
      <Row gutter={24} className={styles.contentRow}>
        <Col xs={24} sm={24} md={16} lg={16}>
          <Card title="推荐文章" bordered={false}>
            <Spin spinning={loading}>
              {articles.length > 0 ? (
                <List
                  itemLayout="horizontal"
                  dataSource={articles}
                  renderItem={(article) => (
                    <List.Item
                      key={article.id}
                      className={styles.articleItem}
                      onClick={() => navigate(`/article/${article.id}`)}
                    >
                      <List.Item.Meta
                        avatar={
                          <Avatar
                            src={article.user?.avatar}
                            size={48}
                            icon={<div>👤</div>}
                          />
                        }
                        title={
                          <div className={styles.articleTitle}>
                            {article.title}
                            {article.cover && (
                              <img
                                src={article.cover}
                                alt="cover"
                                className={styles.articleCover}
                              />
                            )}
                          </div>
                        }
                        description={
                          <div className={styles.articleMeta}>
                            <span className={styles.author}>{article.user?.nickname}</span>
                            <span className={styles.time}>
                              {dayjs(article.create_time).fromNow()}
                            </span>
                            {article.categories?.map((cat) => (
                              <Tag key={cat.id} color="blue">
                                {cat.name}
                              </Tag>
                            ))}
                          </div>
                        }
                      />
                      <div
                        className={styles.articleActions}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Space size="large">
                          <span className={styles.stat}>
                            <EyeOutlined /> {article.view_count}
                          </span>
                          <span className={styles.stat}>
                            <MessageOutlined /> 0
                          </span>
                          <Button
                            type="text"
                            icon={likedArticles.has(article.id) ? <HeartFilled /> : <HeartOutlined />}
                            onClick={() => handleLike(article.id)}
                            style={{
                              color: likedArticles.has(article.id) ? '#ff4d4f' : '#666',
                            }}
                          >
                            {article.like_count}
                          </Button>
                        </Space>
                      </div>
                    </List.Item>
                  )}
                />
              ) : (
                <Empty description="暂无文章" />
              )}
            </Spin>
          </Card>
        </Col>

        <Col xs={24} sm={24} md={8} lg={8}>
          <Card title="热门标签" bordered={false} className={styles.sidebar}>
            <div className={styles.tagContainer}>
              {['React', 'TypeScript', 'Node.js', 'Python', 'Vue', 'JavaScript'].map((tag) => (
                <Tag
                  key={tag}
                  color="blue"
                  style={{ marginBottom: '8px', cursor: 'pointer' }}
                  onClick={() => navigate(`/tag/${tag}`)}
                >
                  {tag}
                </Tag>
              ))}
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Home;
