import { useState } from 'react'
import { profile, skills } from '../data/portfolio'
import PageHeading from '../components/PageHeading'
import TabMenu from '../components/TabMenu'
import ProfilePanel from '../sections/introduction/ProfilePanel'
import StoryPanel from '../sections/introduction/StoryPanel'

const tabs = [
  { id: 'profile', label: '프로필' },
  { id: 'story', label: '자기소개' },
]

export default function Introduction() {
  const [selectedTab, setSelectedTab] = useState('profile')

  return (
    <>
      <PageHeading label="About Me" title="나의 소개" description="스마트시티를 전공하며 웹 개발과 도시 데이터를 공부하고 있습니다." />
      <TabMenu label="나의 소개" tabs={tabs} selected={selectedTab} onSelect={setSelectedTab}>
        {selectedTab === 'profile'
          ? <ProfilePanel profile={profile} skills={skills} />
          : <StoryPanel entries={profile.introduction} />}
      </TabMenu>
    </>
  )
}
