import { Link } from 'react-router-dom'
import EmptyState from '../components/EmptyState'

export default function NotFound() {
  return (
    <EmptyState title="페이지를 찾을 수 없습니다.">
      <Link to="/" className="button button--primary">홈으로 이동</Link>
    </EmptyState>
  )
}
