// import React from 'react'
import { Grid, GridItem, Box, Heading } from '@chakra-ui/react'
import ProtectedPageSection from '../ProtectedPageSection/ProtectedPageSection'

const OverviewTab = () => {
  return (
    <Grid
        templateColumns='repeat(6, 1fr)'
        gap={4}
      >

        {/* history data */}
        <GridItem 
          colSpan={{base: 6, lg: 2}}
        >
          <ProtectedPageSection>
            <Heading />
            <Box />
          </ProtectedPageSection>
          <ProtectedPageSection>
            <Box />
          </ProtectedPageSection>
        </GridItem>

        {/* feeds */}
        <GridItem
          colSpan={{base: 6, lg: 4}}
        >
          <ProtectedPageSection>
            <Box />
          </ProtectedPageSection>
        </GridItem>
      </Grid>
  )
}

export default OverviewTab