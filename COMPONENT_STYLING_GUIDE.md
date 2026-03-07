# 🎨 Component Styling Guide - Placement Analytics Dashboard

This guide helps you apply consistent modern styling to all components using the enhanced theme.

## Theme Colors

```javascript
// Import and use the theme
import enhancedTheme from '../enhancedTheme';

// Primary Gradient Colors
Primary Main: #667eea
Primary Light: #8b9eed
Primary Dark: #5568d3

// Secondary Gradient
Secondary Main: #764ba2
Secondary Light: #9667c4
Secondary Dark: #5d3a87

// Status Colors
Success: #10b981 (for positive metrics)
Error: #ef4444 (for warnings/issues)
Warning: #f59e0b (for alerts)
Info: #3b82f6 (for information)
```

## Common Component Patterns

### 1. Page Header Card
```javascript
<Card sx={{
  borderRadius: 3,
  boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
  overflow: 'hidden',
}}>
  <Box sx={{
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    p: 4,
    textAlign: 'center',
  }}>
    <Icon sx={{ fontSize: 48, mb: 2 }} />
    <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
      Page Title
    </Typography>
    <Typography variant="body2" sx={{ opacity: 0.9 }}>
      Subtitle or description
    </Typography>
  </Box>
  <Box sx={{ p: 3 }}>
    {/* Content */}
  </Box>
</Card>
```

### 2. Stat Cards
```javascript
<Paper
  sx={{
    p: 3,
    borderRadius: 3,
    background: `linear-gradient(135deg, #667eea20 0%, #667eea10 100%)`,
    border: '1px solid #667eea30',
    transition: 'all 0.3s ease',
    '&:hover': {
      transform: 'translateY(-8px)',
      boxShadow: '0 12px 32px #667eea25',
    }
  }}
>
  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
    <Typography variant="body2" sx={{ fontWeight: 600 }}>
      {title}
    </Typography>
    <Icon sx={{ color: '#667eea' }} />
  </Box>
  <Typography variant="h4" sx={{ fontWeight: 700 }}>
    {value}
  </Typography>
</Paper>
```

### 3. Button Styles
```javascript
// Primary Button
<Button
  variant="contained"
  sx={{
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
    '&:hover': {
      boxShadow: '0 8px 24px rgba(102, 126, 234, 0.6)',
      transform: 'translateY(-2px)',
    }
  }}
>
  Click Me
</Button>

// Secondary Button
<Button
  variant="outlined"
  sx={{
    borderColor: '#667eea',
    color: '#667eea',
    '&:hover': {
      borderColor: '#764ba2',
      backgroundColor: 'rgba(102, 126, 234, 0.05)',
    }
  }}
>
  Click Me
</Button>
```

### 4. Input Fields
```javascript
<TextField
  fullWidth
  label="Input Label"
  variant="outlined"
  InputProps={{
    startAdornment: (
      <InputAdornment position="start">
        <Icon sx={{ color: '#667eea' }} />
      </InputAdornment>
    ),
  }}
  sx={{
    '& .MuiOutlinedInput-root': {
      borderRadius: 2,
      transition: 'all 0.3s ease',
      '&:hover fieldset': {
        borderColor: '#667eea',
      },
      '&.Mui-focused fieldset': {
        boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)',
      },
    },
  }}
/>
```

### 5. Data Tables
```javascript
<TableContainer component={Paper} sx={{ borderRadius: 2, boxShadow: 2 }}>
  <Table>
    <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
      <TableRow>
        <TableCell><strong>Column</strong></TableCell>
      </TableRow>
    </TableHead>
    <TableBody>
      {data.map((row) => (
        <TableRow key={row.id} hover>
          <TableCell>{row.value}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
</TableContainer>
```

### 6. Forms with Gradient Background
```javascript
<Box sx={{
  minHeight: '100vh',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  display: 'flex',
  alignItems: 'center',
  py: 4,
  position: 'relative',
}}>
  <Container maxWidth="sm">
    <Card sx={{
      borderRadius: 3,
      boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
      overflow: 'hidden',
    }}>
      {/* Form Content */}
    </Card>
  </Container>
</Box>
```

## Responsive Grid Layout

```javascript
<Grid container spacing={3}>
  {/* Mobile: full width, Tablet: half, Desktop: third */}
  <Grid item xs={12} sm={6} md={4}>
    <Card>Content</Card>
  </Grid>

  {/* Mobile: half, Tablet: third, Desktop: quarter */}
  <Grid item xs={6} sm={4} md={3}>
    <Card>Content</Card>
  </Grid>
</Grid>
```

## Icon Usage

```javascript
import {
  School as SchoolIcon,
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Business as BusinessIcon,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Search as SearchIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';

// Use in components
<Icon sx={{ color: '#667eea', fontSize: 32 }} />
```

## Typography Hierarchy

```javascript
// Page Title
<Typography variant="h2">Main Title</Typography>

// Section Title
<Typography variant="h4">Section Title</Typography>

// Card Title
<Typography variant="h6">Card Title</Typography>

// Body Text
<Typography variant="body1">Regular text</Typography>

// Small Text
<Typography variant="caption">Small text</Typography>
```

## Spacing System

Use Material-UI spacing units (8px base):
```javascript
p: 1,  // 8px
p: 2,  // 16px
p: 3,  // 24px
p: 4,  // 32px

gap: 1,  // 8px gap
gap: 2,  // 16px gap
gap: 3,  // 24px gap
```

## Box Shadows

```javascript
// Light shadow for cards
boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',

// Medium shadow on hover
boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',

// Heavy shadow for modals
boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',

// Color-specific shadow
boxShadow: '0 4px 12px rgba(102, 126, 234, 0.4)',
```

## Border Radius

```javascript
borderRadius: 1,  // 4px
borderRadius: 2,  // 8px
borderRadius: 3,  // 12px (preferred for cards)
borderRadius: '50%',  // Circle (for avatars)
```

## Hover Effects

```javascript
// Subtle lift
'&:hover': {
  transform: 'translateY(-4px)',
  boxShadow: '0 12px 28px rgba(0,0,0,0.15)',
}

// Color shift
'&:hover': {
  backgroundColor: '#667eea',
  color: 'white',
}

// Glow effect
'&:hover': {
  boxShadow: '0 0 20px rgba(102, 126, 234, 0.4)',
}
```

## Transitions

```javascript
transition: 'all 0.3s ease',     // Smooth all changes
transition: 'background 0.3s ease',  // Only background
transition: 'transform 0.2s ease',   // Only transform
```

## Apply to Remaining Components

1. **AddStudent.js / EditStudent.js**
   - Wrap form in gradient container
   - Use styled input fields with icons
   - Add step-by-step visual indicators
   - Use color-coded sections for different field groups

2. **StudentProfile.js**
   - Use header card pattern
   - Create skill badges
   - Add timeline for placement journey
   - Use stat cards for GPA, marks, etc.

3. **CompanyList.js / CompanyProfile.js**
   - Grid layout of company cards
   - Hover effects on cards
   - Icons for hiring count, average salary
   - Filter/search sticky header

4. **NotificationCenter.js**
   - Notification list with icons
   - Color-coded notification types
   - Timestamp relative display
   - Dismiss animations

---

**Remember**: Consistency is key! Always use colors and spacing from the theme.
