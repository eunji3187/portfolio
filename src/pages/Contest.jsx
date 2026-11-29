import { useState } from 'react'
import { activities, activityCategories } from '../data/portfolio'
import PageHeading from '../components/PageHeading'
import TabMenu from '../components/TabMenu'
import ActivityList from '../sections/contest/ActivityList'

export default function Contest() {
  const [selectedTab, setSelectedTab] = useState(activityCategories[0].id)
  const category = activityCategories.find(item => item.id === selectedTab)
  const items = activities.filter(item => item.category === selectedTab)

  return (
    <>
      <PageHeading label="Activities" title="공모전 및 대외활동" description="공모전, 캡스톤 디자인, 교내·대외활동을 유형별로 살펴볼 수 있습니다." />
      <TabMenu label="활동 유형" tabs={activityCategories} selected={selectedTab} onSelect={setSelectedTab}>
        <ActivityList items={items} empty={category.empty} />
      </TabMenu>
    </>
  )
}
