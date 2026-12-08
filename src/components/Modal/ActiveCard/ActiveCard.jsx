
import { useEffect, useState } from 'react'
import Box from '@mui/material/Box'
import Modal from '@mui/material/Modal'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import CircularProgress from '@mui/material/CircularProgress'
import Paper from '@mui/material/Paper'
import MDEditor from '@uiw/react-md-editor'
import rehypeSanitize from 'rehype-sanitize'
import CreditCardIcon from '@mui/icons-material/CreditCard'
import CancelIcon from '@mui/icons-material/Cancel'
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack'
import Divider from '@mui/material/Divider'
import PersonOutlineOutlinedIcon from '@mui/icons-material/PersonOutlineOutlined'
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined'
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined'
import WatchLaterOutlinedIcon from '@mui/icons-material/WatchLaterOutlined'
import AttachFileOutlinedIcon from '@mui/icons-material/AttachFileOutlined'
import ImageOutlinedIcon from '@mui/icons-material/ImageOutlined'
import AutoFixHighOutlinedIcon from '@mui/icons-material/AutoFixHighOutlined'
import AspectRatioOutlinedIcon from '@mui/icons-material/AspectRatioOutlined'
import AddToDriveOutlinedIcon from '@mui/icons-material/AddToDriveOutlined'
import AddOutlinedIcon from '@mui/icons-material/AddOutlined'
import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined'
import ContentCopyOutlinedIcon from '@mui/icons-material/ContentCopyOutlined'
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined'
import ArchiveOutlinedIcon from '@mui/icons-material/ArchiveOutlined'
import ShareOutlinedIcon from '@mui/icons-material/ShareOutlined'
import SubjectRoundedIcon from '@mui/icons-material/SubjectRounded'
import DvrOutlinedIcon from '@mui/icons-material/DvrOutlined'

import ToggleFocusInput from '~/components/Form/ToggleFocusInput'
import VisuallyHiddenInput from '~/components/Form/VisuallyHiddenInput'
import { singleFileValidator } from '~/utils/validators'
import { toast } from 'react-toastify'
import CardUserGroup from './CardUserGroup'
import CardDescriptionMdEditor from './CardDescriptionMdEditor'
import CardActivitySection from './CardActivitySection'


import { styled, useColorScheme } from '@mui/material/styles'
import { useDispatch, useSelector } from 'react-redux'
import { clearAndHideCurrentActiveCard, selectCurrentActiveCard, selectIsShowModalActiveCard, updateCurrentActiveCard } from '~/redux/activeCard/activeCardSlice'
import { cardAssistantAIAPI, updateCardDetailsAPI } from '~/apis'
import { updateCardInBoard } from '~/redux/activeBoard/activeBoardSlice'
import { selectCurrentUser } from '~/redux/user/userSlice'
import { CARD_MEMBER_ACTIONS } from '~/utils/constants'
const SidebarItem = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  cursor: 'pointer',
  fontSize: '14px',
  fontWeight: '600',
  color: theme.palette.mode === 'dark' ? '#90caf9' : '#172b4d',
  backgroundColor: theme.palette.mode === 'dark' ? '#2f3542' : '#091e420f',
  padding: '10px',
  borderRadius: '4px',
  '&:hover': {
    backgroundColor: theme.palette.mode === 'dark' ? '#33485D' : theme.palette.grey[300],
    '&.active': {
      color: theme.palette.mode === 'dark' ? '#000000de' : '#0c66e4',
      backgroundColor: theme.palette.mode === 'dark' ? '#90caf9' : '#e9f2ff'
    }
  }
}))

/**
 * Note: Modal là một low-component mà bọn MUI sử dụng bên trong những thứ như Dialog, Drawer, Menu, Popover. Ở đây dĩ nhiên chúng ta có thể sử dụng Dialog cũng không thành vấn đề gì, nhưng sẽ sử dụng Modal để dễ linh hoạt tùy biến giao diện từ con số 0 cho phù hợp với mọi nhu cầu nhé.
 */
function ActiveCard() {
  // Không dùng biến state để check đóng mở modal nữa vì chúng ta sẽ check theo isShowModalActiveCard trong redux
  // const [isOpen, setIsOpen] = useState(true)
  // const handleOpenModal = () => setIsOpen(true)
  const activeCard = useSelector(selectCurrentActiveCard)
  const isShowModalActiveCard = useSelector(selectIsShowModalActiveCard)
  const currentUser = useSelector(selectCurrentUser)
  const dispatch = useDispatch()
  const { mode } = useColorScheme()
  const [aiLoadingAction, setAiLoadingAction] = useState(null)
  const [aiPreview, setAiPreview] = useState(null)

  useEffect(() => {
    setAiPreview(null)
    setAiLoadingAction(null)
  }, [activeCard?._id])

  const handleCloseModal = () => {
    // setIsOpen(false)
    setAiPreview(null)
    setAiLoadingAction(null)
    dispatch(clearAndHideCurrentActiveCard())
  }
  // fun dung chung cho các trường hợp update card title, description, cover, comment
  const callApiUpdateCard = async (updateData) => {
    const updatedCard = await updateCardDetailsAPI(activeCard._id, updateData)
    // b1 Cập nhật lại cái bản ghi card đang active trong modal
    dispatch(updateCurrentActiveCard(updatedCard))
    // b2 Cập nhật lại cái bản ghi card trong cái activeBoard (nested data)
    dispatch(updateCardInBoard(updatedCard))
    return updatedCard
  }
  const onUpdateCardTitle = (newTitle) => {
    if (newTitle.trim().length > 0 || newTitle.trim() === activeCard.title) {
      callApiUpdateCard({ title: newTitle.trim() })
    }
    return

  }
  const onUpdateCardDescription = (newDescription) => {
    if (newDescription.trim().length > 0 || newDescription === activeCard.description) {
      callApiUpdateCard({ description: newDescription })
    }
    return

  }
  const onUploadCardCover = (event) => {
    // console.log(event.target?.files[0])
    const error = singleFileValidator(event.target?.files[0])
    if (error) {
      toast.error(error)
      return
    }
    let reqData = new FormData()
    reqData.append('cardCover', event.target?.files[0])

    // Gọi API...
    toast.promise(
      callApiUpdateCard(reqData).finally(() => event.target.value = ''), {
      pending: 'Updating...'
    }
    )
  }
  // Dùng async await o day đe component con CardActivitySection chờ và nếu thành công thì mới clear thẻ input comment
  const onAddCardComment = async (commentToAdd) => {
    // 
    await callApiUpdateCard({ commentToAdd })

  }
  const onUpdateCardMembers = (incomingMemberInfo) => {
    callApiUpdateCard({ incomingMemberInfo })
  }

  const handleRunCardAI = async (action) => {
    if (!activeCard?._id || aiLoadingAction) return
    setAiLoadingAction(action)
    try {
      const res = await cardAssistantAIAPI({
        cardId: activeCard._id,
        action
      })
      setAiPreview(res)
    } catch (error) {
      console.error('AI Card Assistant error:', error)
    } finally {
      setAiLoadingAction(null)
    }
  }

  const handleApplyAIDescription = async (mode) => {
    if (!aiPreview?.result) return
    const nextDescription = mode === 'append' && activeCard?.description
      ? `${activeCard.description}\n\n${aiPreview.result}`
      : aiPreview.result
    await callApiUpdateCard({ description: nextDescription })
    toast.success('Updated card description with Gemini AI!')
    setAiPreview(null)
  }
  return (
    <Modal
      disableScrollLock
      open={isShowModalActiveCard}
      onClose={handleCloseModal} // Sử dụng onClose trong trường hợp muốn đóng Modal bằng nút ESC hoặc click ra ngoài Modal
      sx={{ overflowY: 'auto' }}>
      <Box sx={{
        position: 'relative',
        width: 900,
        maxWidth: 900,
        bgcolor: 'white',
        boxShadow: 24,
        borderRadius: '8px',
        border: 'none',
        outline: 0,
        padding: '40px 20px 20px',
        margin: '50px auto',
        backgroundColor: (theme) => theme.palette.mode === 'dark' ? '#1A2027' : '#fff'
      }}>
        <Box sx={{
          position: 'absolute',
          top: '12px',
          right: '10px',
          cursor: 'pointer'
        }}>
          <CancelIcon color="error" sx={{ '&:hover': { color: 'error.light' } }} onClick={handleCloseModal} />
        </Box>
        {
          activeCard?.cover && <Box sx={{ mb: 4 }}>
            <img
              style={{ width: '100%', height: '320px', borderRadius: '6px', objectFit: 'cover' }}
              src={activeCard?.cover}
              alt="card-cover"
            />
          </Box>
        }


        <Box sx={{ mb: 1, mt: -3, pr: 2.5, display: 'flex', alignItems: 'center', gap: 1 }}>
          <CreditCardIcon />

          {/* Feature 01: Xử lý tiêu đề của Card */}
          <ToggleFocusInput
            inputFontSize='22px'
            value={activeCard?.title}
            onChangedValue={onUpdateCardTitle} />
        </Box>

        <Grid container spacing={2} sx={{ mb: 3 }}>
          {/* Left side */}
          <Grid size={{ xs: 12, md: 12, sm: 9, xl: 9 }} >
            <Box sx={{ mb: 3 }}>
              <Typography sx={{ fontWeight: '600', color: 'primary.main', mb: 1 }}>Members</Typography>

              {/* Feature 02: Xử lý các thành viên của Card */}
              <CardUserGroup
                cardMemberIds={activeCard?.memberIds}
                onUpdateCardMembers={onUpdateCardMembers}
              />
            </Box>

            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <SubjectRoundedIcon />
                <Typography variant="span" sx={{ fontWeight: '600', fontSize: '20px' }}>Description</Typography>
              </Box>

              {(aiLoadingAction || aiPreview) && (
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2,
                    my: 1.5,
                    borderColor: 'secondary.main',
                    bgcolor: (theme) => theme.palette.mode === 'dark' ? '#242b38' : '#faf5ff'
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <AutoAwesomeOutlinedIcon fontSize="small" color="secondary" />
                    <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                      Gemini AI Assistant
                    </Typography>
                  </Box>
                  {aiLoadingAction ? (
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 1 }}>
                      <CircularProgress size={18} color="secondary" />
                      <Typography variant="body2" color="text.secondary">
                        Generating response...
                      </Typography>
                    </Box>
                  ) : (
                    <>
                      <Box data-color-mode={mode} sx={{ mb: 1.5, maxHeight: 260, overflowY: 'auto' }}>
                        <MDEditor.Markdown
                          source={aiPreview?.result || ''}
                          rehypePlugins={[[rehypeSanitize]]}
                          style={{ backgroundColor: 'transparent', fontSize: '14px' }}
                        />
                      </Box>
                      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                        {aiPreview?.action === 'improve_description' && (
                          <Button
                            size="small"
                            variant="contained"
                            color="secondary"
                            onClick={() => handleApplyAIDescription('replace')}
                          >
                            Replace Description
                          </Button>
                        )}
                        {(aiPreview?.action === 'improve_description' || aiPreview?.action === 'suggest_subtasks') && (
                          <Button
                            size="small"
                            variant="outlined"
                            color="secondary"
                            onClick={() => handleApplyAIDescription('append')}
                          >
                            Append to Description
                          </Button>
                        )}
                        <Button
                          size="small"
                          color="inherit"
                          onClick={() => setAiPreview(null)}
                        >
                          Dismiss
                        </Button>
                      </Box>
                    </>
                  )}
                </Paper>
              )}

              {/* Feature 03: Xử lý mô tả của Card */}
              <CardDescriptionMdEditor
                cardDescriptionProp={activeCard?.description}
                handleUpdateCardDescription={onUpdateCardDescription}
              />
            </Box>

            <Box sx={{ mb: 3 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <DvrOutlinedIcon />
                <Typography variant="span" sx={{ fontWeight: '600', fontSize: '20px' }}>Activity</Typography>
              </Box>

              {/* Feature 04: Xử lý các hành động, ví dụ comment vào Card */}
              <CardActivitySection cardComments={activeCard?.comments}
                onAddCardComment={onAddCardComment}
              />
            </Box>
          </Grid>

          {/* Right side */}
          <Grid size={{ xs: 12, md: 12, sm: 3, xl: 3 }}>
            <Typography sx={{ fontWeight: '600', color: 'primary.main', mb: 1 }}>Add To Card</Typography>
            <Stack direction="column" spacing={1}>
              {/* Feature 05: Xử lý hành động bản thân user tự join vào card */}
              {/* Nếu user hiện tại đang đăng nhập chưa thuộc mång memberIds của card thì mới cho hiện
              nut Join ra 
             Khi Click vào Join thì nó sẽ luôn là hành động ADD */}
              {!activeCard?.memberIds?.includes(currentUser._id) && <SidebarItem
                onClick={() => onUpdateCardMembers({ userId: currentUser._id, action: CARD_MEMBER_ACTIONS.ADD })}
                className="active">
                <PersonOutlineOutlinedIcon fontSize="small" />
                Join
              </SidebarItem>}

              {/* Feature 06: Xử lý hành động cập nhật ảnh Cover của Card */}
              <SidebarItem className="active" component="label">
                <ImageOutlinedIcon fontSize="small" />
                Cover
                <VisuallyHiddenInput type="file" onChange={onUploadCardCover} />
              </SidebarItem>

              <SidebarItem><AttachFileOutlinedIcon fontSize="small" />Attachment</SidebarItem>
              <SidebarItem><LocalOfferOutlinedIcon fontSize="small" />Labels</SidebarItem>
              <SidebarItem><TaskAltOutlinedIcon fontSize="small" />Checklist</SidebarItem>
              <SidebarItem><WatchLaterOutlinedIcon fontSize="small" />Dates</SidebarItem>
              <SidebarItem><AutoFixHighOutlinedIcon fontSize="small" />Custom Fields</SidebarItem>
            </Stack>

            <Divider sx={{ my: 2 }} />

            <Typography sx={{ fontWeight: '600', color: 'secondary.main', mb: 1 }}>AI Assistant (Gemini)</Typography>
            <Stack direction="column" spacing={1}>
              <SidebarItem
                className="active"
                onClick={() => handleRunCardAI('improve_description')}
              >
                <AutoAwesomeOutlinedIcon fontSize="small" />
                {aiLoadingAction === 'improve_description' ? 'Writing...' : 'Improve Description'}
              </SidebarItem>
              <SidebarItem
                className="active"
                onClick={() => handleRunCardAI('suggest_subtasks')}
              >
                <TaskAltOutlinedIcon fontSize="small" />
                {aiLoadingAction === 'suggest_subtasks' ? 'Generating...' : 'Generate Checklist'}
              </SidebarItem>
              <SidebarItem
                className="active"
                onClick={() => handleRunCardAI('summarize_comments')}
              >
                <DvrOutlinedIcon fontSize="small" />
                {aiLoadingAction === 'summarize_comments' ? 'Summarizing...' : 'Summarize Comments'}
              </SidebarItem>
            </Stack>

            <Divider sx={{ my: 2 }} />

            <Typography sx={{ fontWeight: '600', color: 'primary.main', mb: 1 }}>Power-Ups</Typography>
            <Stack direction="column" spacing={1}>
              <SidebarItem><AspectRatioOutlinedIcon fontSize="small" />Card Size</SidebarItem>
              <SidebarItem><AddToDriveOutlinedIcon fontSize="small" />Google Drive</SidebarItem>
              <SidebarItem><AddOutlinedIcon fontSize="small" />Add Power-Ups</SidebarItem>
            </Stack>

            <Divider sx={{ my: 2 }} />

            <Typography sx={{ fontWeight: '600', color: 'primary.main', mb: 1 }}>Actions</Typography>
            <Stack direction="column" spacing={1}>
              <SidebarItem><ArrowForwardOutlinedIcon fontSize="small" />Move</SidebarItem>
              <SidebarItem><ContentCopyOutlinedIcon fontSize="small" />Copy</SidebarItem>
              <SidebarItem><AutoAwesomeOutlinedIcon fontSize="small" />Make Template</SidebarItem>
              <SidebarItem><ArchiveOutlinedIcon fontSize="small" />Archive</SidebarItem>
              <SidebarItem><ShareOutlinedIcon fontSize="small" />Share</SidebarItem>
            </Stack>
          </Grid>
        </Grid>
      </Box>
    </Modal>
  )
}

export default ActiveCard
