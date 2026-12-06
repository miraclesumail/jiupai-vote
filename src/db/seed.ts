import type { Db } from 'mongodb';

/**
 * 启动时只保证 vote 索引；options / users 使用 MongoDB 已有数据，不再写入 mock。
 */
export async function ensureVoteCollections(db: Db): Promise<void> {
  const optionsCount = await db.collection('options').countDocuments();
  const usersCount = await db.collection('users').countDocuments();
  console.log(`[seed] options=${optionsCount}, users=${usersCount}（只读已有数据）`);

  if (optionsCount === 0) {
    console.warn('[seed] options 集合为空，请先在 MongoDB 写入选项');
  }
  if (usersCount === 0) {
    console.warn('[seed] users 集合为空，请先在 MongoDB 写入用户');
  }

  const voteCol = db.collection('vote');
  await voteCol.createIndex({ name: 1 }, { unique: true });
  await voteCol.createIndex({ option: 1 });
  console.log('[seed] vote 集合与索引就绪');
}
