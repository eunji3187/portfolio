import { useState } from 'react'
import { career, careerCategories } from '../data/portfolio'
import PageHeading from '../components/PageHeading'
import TabMenu from '../components/TabMenu'
import ExperienceTimeline from '../sections/career/ExperienceTimeline'

export default function Career() {
  const [selectedTab, setSelectedTab] = useState(careerCategories[0].id)
  const category = careerCategories.find(item => item.id === selectedTab)
  const items = career.filter(item => item.category === selectedTab)

  return (
    <>
      <PageHeading label="Career" title="경력 및 경험" description="일과 봉사, 교육, 학습 경험을 유형별로 볼 수 있습니다." />
      <TabMenu label="경험 유형" tabs={careerCategories} selected={selectedTab} onSelect={setSelectedTab}>
        <ExperienceTimeline items={items} empty={category.empty} />
      </TabMenu>
    </>
  )
}
