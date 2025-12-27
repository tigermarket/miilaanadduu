import React, { ReactNode } from 'react';
import {
    FlatList,
    ListRenderItem,
    RefreshControl,
    ScrollView,
    SectionList,
    VirtualizedList,
} from 'react-native';
import BaseScreen from './BaseScreen';

type ScreenType = 'static' | 'scroll' | 'flatlist' | 'sectionlist' | 'virtualized' | 'parallax';

interface ContentScreenProps<T> {
  type?: ScreenType;
  children?: ReactNode;
  data?: T[];
  renderItem?: ListRenderItem<T>;
  sections?: { title: string; data: T[] }[];
  refreshing?: boolean;
  onRefresh?: () => void;
  getItem?: (data: T[], index: number) => T;
  getItemCount?: (data: T[]) => number;
  // BaseScreen props passthrough
  withHeader?: boolean;
  HeaderComponent?: React.ReactElement | React.ComponentType<any> | null;
  backgroundColor?: string;
}

function ContentScreen<T>({
  type = 'static',
  children,
  data = [],
  renderItem,
  sections = [],
  refreshing = false,
  onRefresh,
  getItem,
  getItemCount,
  ...props
}: ContentScreenProps<T>) {
  switch (type) {
    case 'scroll':
      return (
        <BaseScreen {...props}>
          <ScrollView
            refreshControl={
              onRefresh ? (
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              ) : undefined
            }
          >
            {children}
          </ScrollView>
        </BaseScreen>
      );

    case 'flatlist':
      return (
        <BaseScreen {...props}>
          <FlatList
            data={data}
            renderItem={renderItem}
            keyExtractor={(_, index) => index.toString()}
            refreshControl={
              onRefresh ? (
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              ) : undefined
            }
          />
        </BaseScreen>
      );

    case 'sectionlist':
      return (
        <BaseScreen {...props}>
          <SectionList
            sections={sections}
            renderItem={renderItem}
            keyExtractor={(_, index) => index.toString()}
            refreshControl={
              onRefresh ? (
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              ) : undefined
            }
          />
        </BaseScreen>
      );

    case 'virtualized':
      return (
        <BaseScreen {...props}>
          <VirtualizedList
            data={data}
            initialNumToRender={4}
            renderItem={renderItem}
            keyExtractor={(_, index) => index.toString()}
            getItem={getItem!}
            getItemCount={getItemCount!}
            refreshControl={
              onRefresh ? (
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              ) : undefined
            }
          />
        </BaseScreen>
      );

    case 'parallax':
      // Placeholder: implement with Animated.ScrollView or a library like react-native-parallax-scroll-view
      return (
        <BaseScreen {...props}>
          <ScrollView>{children}</ScrollView>
        </BaseScreen>
      );

    default:
      return <BaseScreen {...props}>{children}</BaseScreen>;
  }
}

export default ContentScreen;
