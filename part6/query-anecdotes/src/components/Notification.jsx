import useNotification from "../hooks/useNotification"
const Notification = () => {  
  const { notification } = useNotification()
  if(notification === null){
    return null
  }
  const style = {
    border: "solid",
    padding: 10,
    borderWidth: 1,
    marginBottom: 5,
  }



  return <div data-testid="notification" style={style}>
    {notification}
  </div>
}

export default Notification
