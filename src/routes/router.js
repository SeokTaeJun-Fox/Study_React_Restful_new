import MemberInfo from "../pages/member/MemberInfo";
import MemberJoin from "../pages/member/MemberJoin";
import MemberList from "../pages/member/MemberList";
import MemberLogin from "../pages/member/MemberLogin";
import PostList from "../pages/post/PostList";
import PostRead from "../pages/post/PostRead";
import PostUpdate from "../pages/post/PostUpdate";
import PostWrite from "../pages/post/PostWrite";

const { createBrowserRouter } = require("react-router-dom");

const router = createBrowserRouter([
  {
    path: "/members/member-list",
    element: <MemberList />
  },
  {
    path: "/members/member-info/:id",
    element: <MemberInfo />
  },
  {
    path: "/members/member-join",
    element: <MemberJoin />
  },
  {
    path: "/members/member-login",
    element: <MemberLogin />
  },
  {
    path: "/posts/list",
    element: <PostList />
  },
  {
    path: "/posts/read/:id",
    element: <PostRead />
  },
  {
    path: "/posts/write",
    element: <PostWrite />
  },
  {
    path: "/posts/update/:id",
    element: <PostUpdate />
  }
])

export default router;