import { Link } from "waku"

export const Header = () => {
	return (
		<header style={{ borderBottom: "solid 2px" }}>
			Header: <Link to="/">Home</Link>
		</header>
	)
}
