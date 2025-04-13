import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Users, Clock } from 'lucide-react-native';

interface Session {
  id: string;
  name: string;
  participants: number;
  timeLeft: string;
  status: 'active' | 'pending' | 'completed';
}

const mockSessions: Session[] = [
  {
    id: '1',
    name: 'Lunch with Friends',
    participants: 4,
    timeLeft: '2 hours',
    status: 'active',
  },
  {
    id: '2',
    name: 'Team Dinner',
    participants: 6,
    timeLeft: '4 hours',
    status: 'pending',
  },
];

export default function SessionsScreen() {
  const renderSession = ({ item }: { item: Session }) => (
    <TouchableOpacity style={styles.sessionCard}>
      <View style={styles.sessionHeader}>
        <Text style={styles.sessionName}>{item.name}</Text>
        <View style={[
          styles.statusBadge,
          { backgroundColor: item.status === 'active' ? '#4CAF50' : '#FFA000' }
        ]}>
          <Text style={styles.statusText}>
            {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
          </Text>
        </View>
      </View>
      <View style={styles.sessionInfo}>
        <View style={styles.infoItem}>
          <Users size={16} color="#666666" />
          <Text style={styles.infoText}>{item.participants} participants</Text>
        </View>
        <View style={styles.infoItem}>
          <Clock size={16} color="#666666" />
          <Text style={styles.infoText}>{item.timeLeft} remaining</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Sessions</Text>
      <FlatList
        data={mockSessions}
        renderItem={renderSession}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
      />
      <TouchableOpacity style={styles.createButton}>
        <Text style={styles.createButtonText}>Create New Session</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingTop: 60,
  },
  header: {
    fontSize: 28,
    fontFamily: 'Inter_600SemiBold',
    marginBottom: 20,
    paddingHorizontal: 20,
    color: '#1a1a1a',
  },
  listContainer: {
    padding: 20,
  },
  sessionCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sessionName: {
    fontSize: 18,
    fontFamily: 'Inter_600SemiBold',
    color: '#1a1a1a',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontFamily: 'Inter_600SemiBold',
  },
  sessionInfo: {
    gap: 8,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  infoText: {
    fontSize: 14,
    fontFamily: 'Inter_400Regular',
    color: '#666666',
  },
  createButton: {
    backgroundColor: '#328E6E',
    margin: 20,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  createButtonText: {
    color: 'white',
    fontSize: 16,
    fontFamily: 'Inter_600SemiBold',
  },
});