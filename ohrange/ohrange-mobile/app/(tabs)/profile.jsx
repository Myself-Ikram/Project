import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { MaterialIcons, Feather } from '@expo/vector-icons'
import { Link } from 'expo-router'

export default function Profile() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
      </View>

      <View style={styles.profileSection}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>S</Text>
        </View>
        <Text style={styles.userName}>Srivani</Text>
      </View>

      <View style={styles.menuSection}>
        <TouchableOpacity style={styles.menuItem}>
          <MaterialIcons name="info" size={24} color="#333" />
          <Text style={styles.menuText}>About us</Text>
          <MaterialIcons name="chevron-right" size={24} color="#333" style={styles.chevron} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <MaterialIcons name="description" size={24} color="#333" />
          <Text style={styles.menuText}>Terms and Condition</Text>
          <MaterialIcons name="chevron-right" size={24} color="#333" style={styles.chevron} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <MaterialIcons name="privacy-tip" size={24} color="#333" />
          <Text style={styles.menuText}>Privacy Policy</Text>
          <MaterialIcons name="chevron-right" size={24} color="#333" style={styles.chevron} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem}>
          <MaterialIcons name="feedback" size={24} color="#333" />
          <Text style={styles.menuText}>Send Feedback</Text>
          <MaterialIcons name="chevron-right" size={24} color="#333" style={styles.chevron} />
        </TouchableOpacity>

        <View style={styles.helpSection}>
          <Text style={styles.helpTitle}>Need Help?</Text>

          <TouchableOpacity style={styles.menuItem}>
            <MaterialIcons name="help" size={24} color="#333" />
            <Text style={styles.menuText}>How to use</Text>
            <MaterialIcons name="chevron-right" size={24} color="#333" style={styles.chevron} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <MaterialIcons name="delete" size={24} color="#333" />
            <Text style={styles.menuText}>Delete my Account</Text>
            <MaterialIcons name="chevron-right" size={24} color="#333" style={styles.chevron} />
          </TouchableOpacity>

          <TouchableOpacity style={styles.menuItem}>
            <MaterialIcons name="logout" size={24} color="#333" />
            <Text style={styles.menuText}>Logout</Text>
            <MaterialIcons name="chevron-right" size={24} color="#333" style={styles.chevron} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.bottomNav}>
        <Link href="/" style={styles.navItem}>
          <MaterialIcons name="apps" size={24} color="#333" />
          <Text style={styles.navText}>Categories</Text>
        </Link>

        <Link href="/wallet" style={styles.navItem}>
          <MaterialIcons name="account-balance-wallet" size={24} color="#333" />
          <Text style={styles.navText}>Wallet</Text>
        </Link>

        <Link href="/home" style={[styles.navItem, styles.homeButton]}>
          <View style={styles.homeIconContainer}>
            <MaterialIcons name="home" size={32} color="#fff" />
          </View>
        </Link>

        <Link href="/orders" style={styles.navItem}>
          <MaterialIcons name="local-shipping" size={24} color="#333" />
          <Text style={styles.navText}>Orders</Text>
        </Link>

        <Link href="/profile" style={[styles.navItem, styles.activeNavItem]}>
          <MaterialIcons name="person" size={24} color="#22c55e" />
          <Text style={[styles.navText, styles.activeNavText]}>Profile</Text>
        </Link>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5'
  },
  header: {
    padding: 16,
    backgroundColor: '#fff'
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333'
  },
  profileSection: {
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
    marginBottom: 16
  },
  avatarContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#e6ffe6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12
  },
  avatarText: {
    fontSize: 32,
    color: '#333',
    fontWeight: 'bold'
  },
  userName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333'
  },
  menuSection: {
    backgroundColor: '#fff',
    paddingHorizontal: 16
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0'
  },
  menuText: {
    flex: 1,
    marginLeft: 16,
    fontSize: 16,
    color: '#333'
  },
  chevron: {
    marginLeft: 'auto'
  },
  helpSection: {
    marginTop: 16
  },
  helpTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  homeButton: {
    marginTop: -20
  },
  homeIconContainer: {
    backgroundColor: '#22c55e',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: -10
  },
  navText: {
    fontSize: 12,
    color: '#333',
    marginTop: 4
  },
  activeNavItem: {
    color: '#22c55e'
  },
  activeNavText: {
    color: '#22c55e'
  }
})